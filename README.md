# 🧠 Intelligent Document Processing Platform

An AI-powered Intelligent Document Processing (IDP) platform that automatically extracts structured information from unstructured documents using OCR and Google Gemini AI, stores the extracted data in PostgreSQL, and provides an interactive dashboard for document management and analytics.

---

## 🚀 Features

- 📄 Upload PDF, Image, and DOCX documents
- 🔍 OCR-based text extraction
- 🤖 AI-powered field extraction using Google Gemini
- 🗄️ Store extracted data in PostgreSQL
- 📊 Dashboard with document analytics
- 📁 Recent Documents table
- 🔎 Search documents by filename or category
- 📈 Dashboard statistics
- 🏥 Supports multiple document types:
  - Medical Bills
  - Insurance Claims
  - Invoices
  - Receipts
- ⚡ FastAPI backend
- ⚛️ React + Material UI frontend

---

## 🛠 Tech Stack

### Frontend
- React.js
- Material UI (MUI)
- Axios
- Vite

### Backend
- FastAPI
- Python
- Google Gemini API
- OCR (PyMuPDF / OCR Engine)
- PostgreSQL
- Psycopg2

---

## 📂 Project Structure

```
Document_Processing_POC/

│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── services/
│   │   ├── database/
│   │   ├── models/
│   │   └── main.py
│   │
│   ├── uploads/
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation

## 1. Clone Repository

```bash
git clone https://github.com/Dhananjaysaini85/intelligent-document-processing.git

cd intelligent-document-processing
```

---

## 2. Backend Setup

Navigate to backend

```bash
cd backend
```

Create virtual environment

```bash
python -m venv venv
```

Activate virtual environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / Mac

```bash
source venv/bin/activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run FastAPI

```bash
uvicorn app.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

---

## 3. Frontend Setup

Navigate to frontend

```bash
cd frontend
```

Install packages

```bash
npm install
```

Run application

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 🗄 Database

Create PostgreSQL database

```
document_processing
```

Required tables

- document_raw
- document_fields

---

# 🔑 Environment Variables

Create a `.env` file inside backend

```env
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY

DB_HOST=localhost
DB_PORT=5432
DB_NAME=document_processing
DB_USER=postgres
DB_PASSWORD=your_password
```

---

# 📋 Workflow

```
Upload Document
        │
        ▼
OCR Text Extraction
        │
        ▼
Google Gemini AI
(Field Extraction)
        │
        ▼
Save to PostgreSQL
        │
        ▼
Dashboard Visualization
```

---

# 📊 Dashboard

The dashboard includes

- Document Statistics
- Total Documents
- Total Amount
- Categories
- Today's Uploads
- AI Extracted Fields
- Processing Timeline
- AI Insights
- Recent Documents Table
- Search Documents

---

# 📸 Supported Document Types

| Document | Status |
|----------|--------|
| Medical Bill | ✅ |
| Insurance Claim | ✅ |
| Invoice | ✅ |
| Receipt | ✅ |

---

# 📌 Future Enhancements

- 📊 Charts & Analytics
- 🌙 Dark Mode
- 👤 User Authentication
- ☁️ Cloud Storage Integration
- 📤 Export to Excel/PDF
- 📧 Email Notifications
- 🔐 Role-Based Access
- 📱 Responsive Mobile UI
- 📈 OCR Confidence Visualization
- 🤖 Multi-language Document Support

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Dhananjay**

AI & Data Science Student

Built using **React**, **FastAPI**, **PostgreSQL**, and **Google Gemini AI**.