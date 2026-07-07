from app.services.llm_service import extract_fields

text = """
City Care Hospital

Patient : Rahul Sharma

Policy : POL-98231

Claim : CLM-55102

Total : 9240
"""

result = extract_fields(text)

print(result)