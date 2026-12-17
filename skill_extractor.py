import re


SKILLS_LIST = [

    "python",
    "java",
    "c",
    "c++",
    "javascript",

    "html",
    "css",
    "bootstrap",
    "ajax",
    "xml",

    "react",
    "angular",
    "nodejs",
    "expressjs",

    "mysql",
    "mongodb",
    "oracle",
    "sql server",

    "spring",
    "springboot",
    "hibernate",
    "jdbc",
    "jsp",
    "servlet",
    "struts",

    "tensorflow",
    "machine learning",
    "deep learning",
    "nlp",

    "selenium",
    "jira",

    "php"

]


def extract_skills(text):

    text = (text or "").lower()

    found_skills = []

    for skill in SKILLS_LIST:

        pattern = (
            r"(?<![a-z0-9+#])"
            + re.escape(skill)
            + r"(?![a-z0-9+#])"
        )

        if re.search(pattern, text):

            found_skills.append(skill)

    return ", ".join(found_skills)