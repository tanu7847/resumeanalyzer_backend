from sqlalchemy import Column, Integer, String, Text
from database import Base


class User(Base):
    __tablename__ = "users"

    username = Column(
        String(100),
        primary_key=True,
        index=True
    )

    password = Column(
        String(100),
        nullable=False
    )

    role = Column(
        String(10),
        nullable=False,
        default="user"
    )


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    name = Column(String(100))

    skills = Column(Text)

    content = Column(Text)

    username = Column(
        String(100),
        nullable=False,
        index=True
    )


class Job(Base):
    __tablename__ = "jobs"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    title = Column(String(100), nullable=False)

    description = Column(Text)

    skills = Column(Text)