from fastapi import APIRouter, HTTPException, UploadFile, File
from fastapi.responses import FileResponse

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
    get_recent_documents,
    get_document_by_id,
    delete_document,
    replace_document_fields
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


@router.get("/documents/{document_id}")
def document_details(document_id: int):

    document = get_document_by_id(document_id)

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    return document


@router.get("/documents/{document_id}/download")
def download_document(document_id: int):

    document = get_document_by_id(document_id)

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    file_path = document.get("file_path")

    if not file_path or not Path(file_path).exists():
        raise HTTPException(status_code=404, detail="File not found")

    return FileResponse(
        file_path,
        filename=document["document_name"],
        media_type="application/octet-stream"
    )


@router.delete("/documents/{document_id}")
def remove_document(document_id: int):

    file_path = delete_document(document_id)

    if not file_path:
        raise HTTPException(status_code=404, detail="Document not found")

    path = Path(file_path)

    if path.exists():
        path.unlink()

    return {
        "status": "deleted",
        "document_id": document_id
    }


@router.post("/documents/{document_id}/reprocess")
def reprocess_document(document_id: int):

    document = get_document_by_id(document_id)

    if not document:
        raise HTTPException(status_code=404, detail="Document not found")

    file_path = document.get("file_path")

    if not file_path or not Path(file_path).exists():
        raise HTTPException(status_code=404, detail="File not found")

    raw_text = extract_text(file_path)
    extracted_fields = extract_fields(raw_text)

    replace_document_fields(document_id, extracted_fields)

    return {
        "status": "reprocessed",
        "document_id": document_id,
        "raw_text": raw_text,
        "fields": extracted_fields,
        "preview_url": f"http://127.0.0.1:8000/uploads/{document['document_name']}"
    }
