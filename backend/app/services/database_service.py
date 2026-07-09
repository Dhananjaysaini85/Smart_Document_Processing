import json
from app.database.database import conn, cursor

def save_raw_document(
    document_name,
    document_type,
    raw_text,
    file_path
):

    query = """
    INSERT INTO document_raw
    (
        document_name,
        document_type,
        raw_text,
        file_path,
        ocr_engine,
        extraction_status
    )
    VALUES
    (%s,%s,%s,%s,%s,%s)
    RETURNING id;
    """

    try:

        cursor.execute(
            query,
            (
                document_name,
                document_type,
                raw_text,
                file_path,
                "PyMuPDF",
                "Completed"
            )
        )

        document_id = cursor.fetchone()[0]

        conn.commit()

        return document_id

    except Exception as e:

        conn.rollback()
        print("save_raw_document Error:", e)
        raise


def save_document_fields(document_id, extracted_data):

    query = """
    INSERT INTO document_fields
    (
        document_id,
        patient_name,
        hospital_name,
        invoice_number,
        claim_number,
        policy_number,
        bill_amount,
        document_category,
        llm_model,
        confidence_score
    )
    VALUES
    (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s);
    """

    try:

        cursor.execute(
            query,
            (
                document_id,
                extracted_data.get("patient_name"),
                extracted_data.get("hospital_name"),
                extracted_data.get("invoice_number"),
                extracted_data.get("claim_number"),
                extracted_data.get("policy_number"),
                extracted_data.get("bill_amount"),
                extracted_data.get("document_type"),
                "Gemini 2.5 Flash",
                0.98
            )
        )

        conn.commit()

    except Exception as e:

        conn.rollback()
        print("save_document_fields Error:", e)
        raise

def get_recent_documents():

    query = """
    SELECT
        dr.id,
        dr.document_name,
        dr.document_type,
        dr.upload_time,
        df.patient_name,
        df.document_category,
        df.bill_amount
    FROM document_raw dr
    LEFT JOIN document_fields df
    ON dr.id = df.document_id
    ORDER BY dr.id DESC;
    """

    try:

        cursor.execute(query)
    
        rows = cursor.fetchall()
    
    except Exception as e:
    
        conn.rollback()
        print("get_recent_documents Error:", e)
        raise

    documents = []

    for row in rows:

        documents.append({

            "id": row[0],
            "document_name": row[1],
            "document_type": row[2],
            "upload_time": str(row[3]),
            "patient_name": row[4],
            "document_category": row[5],
            "bill_amount": row[6]

        })

    return documents


def get_document_by_id(document_id):

    query = """
    SELECT
        dr.id,
        dr.document_name,
        dr.document_type,
        dr.upload_time,
        dr.raw_text,
        dr.file_path,
        df.patient_name,
        df.hospital_name,
        df.invoice_number,
        df.claim_number,
        df.policy_number,
        df.bill_amount,
        df.document_category,
        df.confidence_score
    FROM document_raw dr
    LEFT JOIN document_fields df
    ON dr.id = df.document_id
    WHERE dr.id = %s;
    """

    try:

        cursor.execute(query, (document_id,))
        row = cursor.fetchone()

    except Exception as e:

        conn.rollback()
        print("get_document_by_id Error:", e)
        raise

    if not row:
        return None

    return {
        "id": row[0],
        "document_name": row[1],
        "document_type": row[2],
        "upload_time": str(row[3]),
        "raw_text": row[4],
        "file_path": row[5],
        "patient_name": row[6],
        "hospital_name": row[7],
        "invoice_number": row[8],
        "claim_number": row[9],
        "policy_number": row[10],
        "bill_amount": row[11],
        "document_category": row[12],
        "confidence_score": row[13],
    }


def delete_document(document_id):

    try:

        cursor.execute(
            "DELETE FROM document_fields WHERE document_id = %s;",
            (document_id,)
        )

        cursor.execute(
            "DELETE FROM document_raw WHERE id = %s RETURNING file_path;",
            (document_id,)
        )

        row = cursor.fetchone()
        conn.commit()

    except Exception as e:

        conn.rollback()
        print("delete_document Error:", e)
        raise

    return row[0] if row else None


def replace_document_fields(document_id, extracted_data):

    try:

        cursor.execute(
            "DELETE FROM document_fields WHERE document_id = %s;",
            (document_id,)
        )

        conn.commit()
        save_document_fields(document_id, extracted_data)

    except Exception as e:

        conn.rollback()
        print("replace_document_fields Error:", e)
        raise
