-- Court Justice Database Schema (As per ui elements.md spec)

-- 1. Users (Everyone lives here)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('CIVILIAN', 'LAWYER', 'JUDGE', 'ADMIN')),
    full_name VARCHAR(255),
    phone VARCHAR(20),
    address TEXT,
    linked_lawyer_id INT REFERENCES users(id),
    employee_id VARCHAR(50), -- For judges and admin staff
    court_hall_number VARCHAR(20), -- For judges
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Cases (The core unit)
CREATE TABLE IF NOT EXISTS cases (
    id SERIAL PRIMARY KEY,
    cnr_number VARCHAR(50) UNIQUE NOT NULL, -- The fancy ID (KL-HC-2026-009)
    petitioner_id INT REFERENCES users(id),
    petitioner_name VARCHAR(255) NOT NULL,
    respondent_name VARCHAR(255) NOT NULL,
    case_type VARCHAR(50) DEFAULT 'CIVIL',
    case_description TEXT,
    lawyer_id INT REFERENCES users(id), -- Assigned Lawyer
    judge_id INT REFERENCES users(id),  -- Assigned Judge
    status VARCHAR(50) DEFAULT 'FILED' CHECK (status IN ('FILED', 'HEARING', 'VERDICT_PENDING', 'DISPOSED', 'CLOSED')),
    outcome TEXT CHECK (outcome IN ('WIN', 'LOSS', 'SETTLED', 'ALLOWED', 'DISMISSED')),
    judge_notes TEXT,
    is_urgent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW(),
    filing_date DATE DEFAULT CURRENT_DATE
);

-- 3. Hearings (The Calendar)
CREATE TABLE IF NOT EXISTS hearings (
    id SERIAL PRIMARY KEY,
    case_id INT REFERENCES cases(id) ON DELETE CASCADE,
    hearing_date DATE NOT NULL,
    hearing_time VARCHAR(20),
    judge_notes TEXT,
    notes TEXT,
    next_action VARCHAR(100),
    status VARCHAR(50) DEFAULT 'SCHEDULED',
    created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Evidence (The Files in MinIO)
CREATE TABLE IF NOT EXISTS evidence (
    id SERIAL PRIMARY KEY,
    case_id INT REFERENCES cases(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    minio_path VARCHAR(500) NOT NULL, -- Path inside MinIO bucket
    file_hash VARCHAR(64) NOT NULL, -- Security Fingerprint (SHA-256)
    file_size BIGINT,
    uploaded_by INT REFERENCES users(id),
    uploaded_at TIMESTAMP DEFAULT NOW()
);

-- 5. Lawyer Stats (For ranking and dashboard)
CREATE TABLE IF NOT EXISTS lawyer_stats (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) UNIQUE,
    bar_council_id VARCHAR(100),
    total_cases INT DEFAULT 0,
    wins INT DEFAULT 0,
    losses INT DEFAULT 0,
    win_rate DECIMAL(5,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for Performance
CREATE INDEX IF NOT EXISTS idx_cases_cnr ON cases(cnr_number);
CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(status);
CREATE INDEX IF NOT EXISTS idx_cases_lawyer ON cases(lawyer_id);
CREATE INDEX IF NOT EXISTS idx_cases_judge ON cases(judge_id);
CREATE INDEX IF NOT EXISTS idx_cases_urgent ON cases(is_urgent) WHERE is_urgent = TRUE;
CREATE INDEX IF NOT EXISTS idx_hearings_date ON hearings(hearing_date);
CREATE INDEX IF NOT EXISTS idx_evidence_case ON evidence(case_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- 6. Notices (Court notices and orders)
CREATE TABLE IF NOT EXISTS notices (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    case_id INT REFERENCES cases(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'NOTICE' CHECK (type IN ('NOTICE', 'ORDER', 'SUMMONS', 'JUDGMENT')),
    read_status BOOLEAN DEFAULT FALSE,
    file_url TEXT,
    issued_date TIMESTAMP DEFAULT NOW(),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Additional indexes
CREATE INDEX IF NOT EXISTS idx_notices_user ON notices(user_id);
CREATE INDEX IF NOT EXISTS idx_notices_case ON notices(case_id);
CREATE INDEX IF NOT EXISTS idx_notices_type ON notices(type);
CREATE INDEX IF NOT EXISTS idx_notices_read ON notices(read_status);

-- 7. Counters (For sequential numbering)
CREATE TABLE IF NOT EXISTS counters (
    id SERIAL PRIMARY KEY,
    counter_name VARCHAR(50) UNIQUE NOT NULL,
    year INT NOT NULL,
    current_value INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(counter_name, year)
);

-- Index for counters
CREATE INDEX IF NOT EXISTS idx_counters_name_year ON counters(counter_name, year);

-- 8. Audit Logs (System activity tracking)
CREATE TABLE IF NOT EXISTS audit_logs (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(50),
    entity_id INT,
    ip_address VARCHAR(45),
    user_agent TEXT,
    details JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for audit logs
CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
