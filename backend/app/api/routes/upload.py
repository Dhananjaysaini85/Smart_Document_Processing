from fastapi import APIRouter, UploadFile, File

from app.services.upload_service import save_uploaded_file
from app.services.document_loader import extract_text

from pathlib import Path

from app.services.document_loader import extract_text
from app.services.database_service import (
    save_raw_document,
    save_document_fields
)
from app.services.llm_service import extract_fields

from app.services.database_service import (
    save_raw_document,
    save_document_fields,
    get_recent_documents
)

router = APIRouter()


@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):

    saved_path = save_uploaded_file(file)

    raw_text = extract_text(saved_path)

    document_id = save_raw_document(
        document_name=file.filename,
        document_type=Path(file.filename).suffix,
        raw_text=raw_text,
        file_path=saved_path
    )
    print("Saved document:", document_id)

    extracted_fields = extract_fields(raw_text)
    print(extracted_fields)

    save_document_fields(
        document_id,
        extracted_fields
    )

    return {
        "status": "success",
        "document_id": document_id,
        "raw_text": raw_text,
        "fields": extracted_fields,
        "preview_url": f"http://127.0.0.1:8000/uploads/{file.filename}"
    }


@router.get("/documents")
def recent_documents():

    return get_recent_documents()