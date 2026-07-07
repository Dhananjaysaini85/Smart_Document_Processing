import psycopg2

conn = psycopg2.connect(
    host="localhost",
    database="document_ai",
    user="postgres",
    password="1234567890",
    port="5432"
)

cursor = conn.cursor()