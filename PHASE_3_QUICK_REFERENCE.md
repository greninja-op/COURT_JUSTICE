# ⚡ Phase 3 Quick Reference

## 🎯 What Changed

Phase 3 added proper authentication with controller pattern and transaction-based registration.

## 📍 New Endpoints

```
POST /api/auth/signup/civilian    - Register civilian (auto-verified)
POST /api/auth/signup/lawyer      - Register lawyer (needs approval)
POST /api/auth/login               - Login (all roles)
```

## 🧪 Quick Test

```bash
# 1. Start backend
cd backend
npm start

# 2. Run automated tests
node test-phase3-auth.js
```

## 📝 Test Data

### Civilian Signup
```json
POST /api/auth/signup/civilian
{
  "full_name": "Melbin KS",
  "email": "melbin@gmail.com",
  "password": "mypassword123",
  "phone": "9876543210"
}
```

### Lawyer Signup
```json
POST /api/auth/signup/lawyer
{
  "full_name": "Adv. John Doe",
  "email": "john.law@court.in",
  "password": "lawyerpass123",
  "phone": "9876543211",
  "bar_council_id": "KERALA/2024/99"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "qwerty@gmail.com",
  "password": "12345678"
}
```

## 🔑 Key Features

- ✅ Civilians get token immediately
- ✅ Lawyers need admin approval
- ✅ Transaction rollback on errors
- ✅ 30-day JWT tokens
- ✅ bcryptjs password hashing

## 📁 New Files

- `backend/src/controllers/authController.js`
- `backend/src/routes/authRoutes.js`
- `backend/test-phase3-auth.js`

## 🔄 Backward Compatible

Old endpoints still work:
- `/api/auth/register` → civilian signup
- `/api/auth/register-lawyer` → lawyer signup

---

**Full docs**: See `PHASE_3_COMPLETE.md`
