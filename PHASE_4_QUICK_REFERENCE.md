# ⚡ Phase 4 Quick Reference - Case Filing

## 🎯 What Changed

Phase 4 added case filing with PDF upload, SHA-256 hashing, and MinIO storage.

## 📍 New Endpoint

```
POST /api/cases/file    - File new case with PDF upload
```

## 🧪 Quick Test

```bash
# 1. Start backend
cd backend
npm start

# 2. Run automated tests
node test-phase4-cases.js
```

## 📝 Test with Postman

```
POST http://localhost:3000/api/cases/file
Content-Type: multipart/form-data

Form Data:
- petition_pdf: [Select PDF file]
- respondent_name: "Evil Corporation Pvt Ltd"
- title: "Illegal Land Acquisition"
- user_id: "1"
```

Expected Response:
```json
{
  "message": "Case Filed Successfully!",
  "cnr": "KL-HC-2026-123456",
  "caseId": 1
}
```

## 🔑 Key Features

- ✅ PDF file upload with multer
- ✅ SHA-256 hash generation (security fingerprint)
- ✅ MinIO storage integration
- ✅ CNR number generation (KL-HC-YYYY-NNNNNN)
- ✅ Evidence tracking in database
- ✅ File integrity verification

## 📁 New Files

- `backend/src/controllers/caseController.js`
- `backend/src/routes/caseRoutes.js`
- `backend/src/config/minio-phase4.js`
- `backend/test-phase4-cases.js`

## 🗄️ MinIO Access

- URL: http://localhost:9001
- Username: minioadmin
- Password: minioadmin123
- Bucket: case-files

## 🔄 All Case Endpoints

```
POST /api/cases/file          - File new case
GET  /api/cases               - Get all cases
GET  /api/cases/:id           - Get case by ID
PUT  /api/cases/:id           - Update case
POST /api/cases/evidence      - Upload evidence
```

## 🔐 Security

Each file gets:
- Unique timestamp-based filename
- SHA-256 hash for verification
- Separate storage (MinIO) from metadata (PostgreSQL)
- User ID tracking for audit trail

---

**Full docs**: See `PHASE_4_COMPLETE.md`
