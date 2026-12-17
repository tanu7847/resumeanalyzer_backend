import re
from functools import lru_cache

from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity


@lru_cache(maxsize=1)
def get_model():

    return SentenceTransformer(
        "sentence-transformers/all-MiniLM-L6-v2"
    )


def clean_skills_to_set(skills_str):

    if not skills_str:
        return set()

    return {
        skill.strip().lower()
        for skill in re.split(r"[,;]", skills_str)
        if skill.strip()
    }


def match_resume_to_jobs(resume_skills, jobs):

    resume_skills = resume_skills or ""

    resume_set = clean_skills_to_set(resume_skills)

    results = []

    if not jobs:
        return results

    model = get_model()

    resume_embedding = model.encode([resume_skills])

    for job in jobs:

        job_skills = job.skills or ""

        job_set = clean_skills_to_set(job_skills)

        matched_skills = resume_set.intersection(job_set)

        if job_set:

            skill_score = (
                len(matched_skills) / len(job_set)
            ) * 100

        else:

            skill_score = 0.0

        job_embedding = model.encode([job_skills])

        raw_similarity = cosine_similarity(
            resume_embedding,
            job_embedding
        )[0][0]

        semantic_score = max(
            0.0,
            float(raw_similarity)
        ) * 100

        final_score = (
            0.7 * skill_score
        ) + (
            0.3 * semantic_score
        )

        results.append({

            "id": job.id,

            "title": job.title,

            "description": job.description,

            "skills": job_skills,

            "score": round(final_score, 2),

            "skill_score": round(skill_score, 2),

            "semantic_score": round(
                semantic_score,
                2
            ),

            "matched_skills": sorted(
                skill.title()
                for skill in matched_skills
            )

        })

    return sorted(
        results,
        key=lambda x: x["score"],
        reverse=True
    )