from fastapi import APIRouter
from app.database.database import conn

router = APIRouter()


@router.get("/dashboard")
def dashboard():

    cursor = conn.cursor()

    # Total uploaded documents
    cursor.execute("""
        SELECT COUNT(*)
        FROM document_raw
    """)
    total_docs = cursor.fetchone()[0]

    # Total bill amount
    cursor.execute("""
        SELECT COALESCE(SUM(bill_amount),0)
        FROM document_fields
    """)
    total_amount = cursor.fetchone()[0]

    # Total categories
    cursor.execute("""
        SELECT COUNT(DISTINCT document_category)
        FROM document_fields
    """)
    total_categories = cursor.fetchone()[0]

    # Today's uploads
    cursor.execute("""
        SELECT COUNT(*)
        FROM document_raw
        WHERE DATE(upload_time)=CURRENT_DATE
    """)
    today = cursor.fetchone()[0]

    return {
        "total_documents": total_docs,
        "total_amount": total_amount,
        "categories": total_categories,
        "today": today
    }