import pdfplumber


def extract_text(file):

    pages_text = []

    with pdfplumber.open(file) as pdf:

        for page in pdf.pages:

            text = page.extract_text() or ""

            pages_text.append(text)

    return "\n".join(pages_text)