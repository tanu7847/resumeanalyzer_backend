import os
from sqlalchemy import func
from fastapi import (
    FastAPI,
    Depends,
    Form,
    UploadFile,
    File,
    HTTPException
)

from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from passlib.context import CryptContext

import models

from database import SessionLocal, engine, get_db
from resume_parser import extract_text
from skill_extractor import extract_skills
from matcher import match_resume_to_jobs


app = FastAPI(
    title="Resume Analyzer & Job Matcher",
    description="AI-powered Resume Analysis and Job Matching API",
    version="1.0.0"
)


# ---------------- CORS CONFIGURATION ----------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


# ---------------- DATABASE ----------------

# Creates missing tables only.
# It does not modify existing database columns.

models.Base.metadata.create_all(bind=engine)


# ---------------- PASSWORD SECURITY ----------------

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(
    plain_password: str,
    hashed_password: str
):
    return pwd_context.verify(
        plain_password,
        hashed_password
    )


# ---------------- ADMIN CREATION ----------------

def create_admin_if_missing():

    db = SessionLocal()

    try:

        existing_admin = db.query(models.User).filter(
            models.User.username == "admin"
        ).first()

        if existing_admin:
            print("Admin account already exists.")
            return

        admin_password = os.getenv(
            "ADMIN_PASSWORD",
            "admin"
        )

        admin = models.User(
            username="admin",
            password=hash_password(admin_password),
            role="admin"
        )

        db.add(admin)
        db.commit()

        print("Admin account created.")

    except IntegrityError:

        db.rollback()
        print("Admin account already exists.")

    except Exception as e:

        db.rollback()
        print("Admin creation error:", str(e))

    finally:

        db.close()


@app.on_event("startup")
def startup_event():

    create_admin_if_missing()


# ---------------- REQUEST MODELS ----------------

class RegisterDto(BaseModel):

    username: str = Field(
        min_length=1,
        max_length=100
    )

    password: str = Field(
        min_length=1
    )

    role: str = "user"


class LoginDto(BaseModel):

    username: str

    password: str


class JobDto(BaseModel):

    title: str

    description: str

    skills: str


# ---------------- RESPONSE HELPERS ----------------

def user_response(user):

    return {
        "username": user.username,
        "role": user.role
    }


def resume_response(resume):

    return {
        "id": resume.id,
        "name": resume.name,
        "skills": resume.skills,
        "content": resume.content,
        "username": resume.username
    }


def job_response(job):

    return {
        "id": job.id,
        "title": job.title,
        "description": job.description,
        "skills": job.skills
    }


# ---------------- HOME ----------------

@app.get("/")
def home():

    return {
        "message": "Resume Analyzer API is running"
    }


@app.get("/health")
def health():

    return {
        "status": "ok"
    }


# ---------------- REGISTER ----------------

@app.post("/register")
def register(
    r: RegisterDto,
    db: Session = Depends(get_db)
):

    username = r.username.strip()

    if not username:

        raise HTTPException(
            status_code=400,
            detail="Username is required"
        )

    existing_user = db.query(models.User).filter(
        models.User.username == username
    ).first()

    if existing_user:

        raise HTTPException(
            status_code=409,
            detail="Username already exists"
        )

    # Public registration always creates a normal user.
    new_user = models.User(
        username=username,
        password=hash_password(r.password),
        role="user"
    )

    db.add(new_user)

    try:

        db.commit()
        db.refresh(new_user)

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="Username already exists"
        )

    return {
        "message": "Registration Successful",
        "user": user_response(new_user)
    }


# ---------------- GET USERS ----------------

@app.get("/users")
def get_users(
    db: Session = Depends(get_db)
):

    users = db.query(models.User).all()

    return {
        "data": [
            user_response(user)
            for user in users
        ]
    }


# ---------------- ADMIN DASHBOARD STATISTICS ----------------

@app.get("/admin/stats")
def admin_stats(db: Session = Depends(get_db)):

    # Count only normal registered users
    total_users = db.query(func.count(models.User.username)).filter(
        models.User.role == "user"
    ).scalar() or 0

    # Count all jobs
    total_jobs = db.query(func.count(models.Job.id)).scalar() or 0

    # Count all uploaded resumes
    total_resumes = db.query(func.count(models.Resume.id)).scalar() or 0

    return {
        "total_users": total_users,
        "total_jobs": total_jobs,
        "total_resumes": total_resumes
    }


# ---------------- ADMIN VIEW ALL RESUMES ----------------

@app.get("/admin/resumes")
def admin_get_all_resumes(db: Session = Depends(get_db)):

    resumes = db.query(models.Resume).order_by(
        models.Resume.id.desc()
    ).all()

    return {
        "data": [
            resume_response(resume)
            for resume in resumes
        ]
    }

# ---------------- LOGIN ----------------

@app.post("/login")
def login(
    log: LoginDto,
    db: Session = Depends(get_db)
):

    db_user = db.query(models.User).filter(
        models.User.username == log.username.strip()
    ).first()

    if not db_user:

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    if not verify_password(
        log.password,
        db_user.password
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )

    return {
        "message": "Login success",
        "user": user_response(db_user)
    }


# ---------------- GET USER RESUMES ----------------

@app.get("/resumes/{uname}")
def get_resume(
    uname: str,
    db: Session = Depends(get_db)
):

    resumes = db.query(models.Resume).filter(
        models.Resume.username == uname
    ).order_by(
        models.Resume.id.desc()
    ).all()

    return {
        "data": [
            resume_response(resume)
            for resume in resumes
        ]
    }


# ---------------- UPLOAD RESUME ----------------

@app.post("/upload-resume/")
async def upload_resume(
    username: str = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    if not file.filename:

        raise HTTPException(
            status_code=400,
            detail="File name is missing"
        )

    if not file.filename.lower().endswith(".pdf"):

        raise HTTPException(
            status_code=400,
            detail="Please upload a PDF file"
        )

    try:

        content = extract_text(file.file)

    except Exception as e:

        raise HTTPException(
            status_code=400,
            detail=f"Unable to read PDF: {str(e)}"
        )

    if not content.strip():

        raise HTTPException(
            status_code=400,
            detail="No readable text found in PDF"
        )

    skills = extract_skills(content)

    resume = models.Resume(
        name=file.filename[:100],
        skills=skills,
        content=content,
        username=username.strip()
    )

    db.add(resume)
    db.commit()
    db.refresh(resume)

    return {
        "message": "Resume uploaded successfully",
        "resume": resume_response(resume)
    }


# ---------------- MATCH RESUME WITH JOBS ----------------

@app.get("/match/{resume_id}")
def match_resume(
    resume_id: int,
    db: Session = Depends(get_db)
):

    resume = db.query(models.Resume).filter(
        models.Resume.id == resume_id
    ).first()

    if not resume:

        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    jobs = db.query(models.Job).all()

    matched_jobs = match_resume_to_jobs(
        resume.skills or "",
        jobs
    )

    return {
        "matched_jobs": matched_jobs
    }


# ---------------- ADD JOB ----------------

@app.post("/jobs")
def add_job(
    j: JobDto,
    db: Session = Depends(get_db)
):

    new_job = models.Job(
        title=j.title,
        description=j.description,
        skills=j.skills
    )

    db.add(new_job)
    db.commit()
    db.refresh(new_job)

    return {
        "message": "Job added successfully",
        "job": job_response(new_job)
    }


# ---------------- GET ALL JOBS ----------------

@app.get("/jobs")
def get_jobs(
    db: Session = Depends(get_db)
):

    jobs = db.query(models.Job).order_by(
        models.Job.id.desc()
    ).all()

    return {
        "data": [
            job_response(job)
            for job in jobs
        ]
    }


# ---------------- DELETE JOB ----------------

@app.delete("/jobs/{job_id}")
def delete_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    job = db.query(models.Job).filter(
        models.Job.id == job_id
    ).first()

    if not job:

        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    db.delete(job)
    db.commit()

    return {
        "message": "Job deleted successfully"
    }

@app.get("/admin/resumes")
def admin_get_all_resumes(db: Session = Depends(get_db)):
    resumes = db.query(models.Resume).order_by(
        models.Resume.id.desc()
    ).all()

    return {
        "data": [
            resume_response(resume)
            for resume in resumes
        ]
    }


@app.get("/admin/stats")
def admin_stats(db: Session = Depends(get_db)):

    total_users = db.query(func.count(models.User.username)).filter(
        models.User.role == "user"
    ).scalar() or 0

    total_jobs = db.query(func.count(models.Job.id)).scalar() or 0

    total_resumes = db.query(func.count(models.Resume.id)).scalar() or 0

    return {
        "total_users": total_users,
        "total_jobs": total_jobs,
        "total_resumes": total_resumes
    }
