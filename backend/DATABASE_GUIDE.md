# CivicEye — Database Workflow Guide

## Quick Reference

| Task | Command |
|------|---------|
| Switch to LOCAL | `copy .env.local .env` |
| Switch to CLOUD | `copy .env.cloud .env` |
| Backup LOCAL → file | `pg_dump ...` (see below) |
| Restore file → CLOUD | `psql ...` (see below) |
| Setup tables on new DB | `psql -f schema.sql` |

---

## 1. Switching Between Local and Cloud

### Use Local (Docker PostgreSQL)
```powershell
cd "c:\MAIN PROJECT\COURT THINGY\COURT JUSTICE\backend"
copy .env.local .env
# Then restart your server
npm run dev
```

### Use Cloud (Supabase PostgreSQL)
```powershell
cd "c:\MAIN PROJECT\COURT THINGY\COURT JUSTICE\backend"
copy .env.cloud .env
# Then restart your server
npm run dev
```

> **IMPORTANT:** Edit `.env.cloud` first and replace `YOUR_SUPABASE_PASSWORD_HERE` with your actual Supabase database password.

---

## 2. First-Time Setup on Supabase

Run the schema on your Supabase database to create all 8 tables:

### Option A: Via Supabase SQL Editor (Easiest)
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project → **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy-paste the entire contents of `backend/src/database/schema.sql`
5. Click **Run**

### Option B: Via Command Line
```powershell
# Install psql if not already done
winget install PostgreSQL.psql --accept-source-agreements

# Run schema on Supabase
psql "postgresql://postgres:YOUR_PASSWORD@db.ddqhqylnqwloxxzkyixy.supabase.co:5432/postgres" -f "backend/src/database/schema.sql"
```

---

## 3. When Database is Updated (Backup & Sync)

### Backup LOCAL database to a file
```powershell
# From Docker container
docker exec -t court-justice-postgres-1 pg_dump -U civiceye_user -d civiceye --no-owner --no-acl > backup.sql

# Or if running PostgreSQL locally
pg_dump -U civiceye_user -d civiceye --no-owner --no-acl -f backup.sql
```

### Restore backup file → CLOUD (Supabase)
```powershell
psql "postgresql://postgres:YOUR_PASSWORD@db.ddqhqylnqwloxxzkyixy.supabase.co:5432/postgres" -f backup.sql
```

### Backup CLOUD → file
```powershell
pg_dump "postgresql://postgres:YOUR_PASSWORD@db.ddqhqylnqwloxxzkyixy.supabase.co:5432/postgres" --no-owner --no-acl -f cloud_backup.sql
```

### Restore CLOUD backup → LOCAL
```powershell
# Into Docker container
docker exec -i court-justice-postgres-1 psql -U civiceye_user -d civiceye < cloud_backup.sql

# Or locally
psql -U civiceye_user -d civiceye -f cloud_backup.sql
```

---

## 4. Switching Computers (Full Restore)

When moving to a new computer:

### Step 1: On OLD computer — Export everything
```powershell
# Backup cloud DB (has latest data)
pg_dump "postgresql://postgres:YOUR_PASSWORD@db.ddqhqylnqwloxxzkyixy.supabase.co:5432/postgres" --no-owner --no-acl -f civiceye_full_backup.sql
```

### Step 2: On NEW computer — Setup
```powershell
# 1. Clone/copy your project
# 2. Install dependencies
cd backend
npm install

# 3. Copy your .env.cloud file and set password
copy .env.cloud .env

# 4. Start the server — it connects to Supabase directly
npm run dev
```

> Since your data is already on Supabase (cloud), the new computer just needs to connect to it. No restore needed!

### If you also need local Docker DB on new computer:
```powershell
# 1. Start Docker containers
docker compose up -d

# 2. Wait for postgres to start, then restore
docker exec -i court-justice-postgres-1 psql -U civiceye_user -d civiceye < civiceye_full_backup.sql

# 3. Switch to local
copy .env.local .env
```

---

## 5. Keep Both in Sync

Best Practice: **Use Supabase as the primary (source of truth).**

| When | Do This |
|------|---------|
| After adding data locally | Backup local → Restore to cloud |
| Before switching computers | Backup cloud → Take the `.sql` file |
| Starting fresh on new PC | Just use `.env.cloud` — data is in Supabase |
| Want local copy for offline dev | Backup cloud → Restore to local Docker |
