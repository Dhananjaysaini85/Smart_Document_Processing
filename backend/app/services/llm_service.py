import json
import re
import os

import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def extract_fields(raw_text):

    prompt = f"""
You are an Intelligent Document Processing AI.

Analyze the following document.

First identify the document type.

Possible document types:

- Medical Bill
- Invoice
- Receipt
- Insurance Claim
- Purchase Order
- Utility Bill
- Other

Extract every field if available.

Return ONLY valid JSON.

Schema:

{{
    "document_type":"",
    "patient_name":"",
    "hospital_name":"",
    "vendor_name":"",
    "invoice_number":"",
    "claim_number":"",
    "policy_number":"",
    "bill_amount":"",
    "invoice_date":"",
    "gst_number":"",
    "confidence_score":""
}}

Rules:

- Never explain.
- Never write markdown.
- Missing values should be "".
- Amount should contain numbers only.
- confidence_score between 0 and 1.

Document:

{raw_text}
"""

    response = model.generate_content(prompt)

    text = response.text.strip()

    # Remove ```json and ```
    text = re.sub(r"^```json", "", text)
    text = re.sub(r"^```", "", text)
    text = re.sub(r"```$", "", text)

    text = text.strip()

    try:
        data = json.loads(response.text)
    except Exception:
        data = {}
    
    return data