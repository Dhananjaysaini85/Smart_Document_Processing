import fitz
import pytesseract
from PIL import Image
from docx import Document
from pathlib import Path


def extract_text(file_path: str):

    extension = Path(file_path).suffix.lower()

    if extension == ".pdf":
        return extract_pdf(file_path)

    elif extension in [".png", ".jpg", ".jpeg"]:
        return extract_image(file_path)

    elif extension == ".docx":
        return extract_docx(file_path)

    else:
        raise Exception(f"Unsupported file type: {extension}")


def extract_pdf(file_path):

    pdf = fitz.open(file_path)

    text = ""

    for page in pdf:
        text += page.get_text()

    pdf.close()

    return text


def extract_image(file_path):

    image = Image.open(file_path)

    text = pytesseract.image_to_string(image)

    return text


def extract_docx(file_path):

    doc = Document(file_path)

    text = ""

    for para in doc.paragraphs:
        text += para.text + "\n"

    return text