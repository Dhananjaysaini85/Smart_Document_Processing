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
        extraction_status
    )
    VALUES
    (%s,%s,%s,%s,%s)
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