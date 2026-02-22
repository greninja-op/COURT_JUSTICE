This is the **"Clear-Cut" Construction Manual** for the **Court Justice** application.

I have broken this down page-by-page. For every single screen, you will see exactly **What it looks like (UI)**, **What the Code does (Backend)**, and **What happens to the Data (DB)**.

---

### **1. The Gateway: Login Page**

**Target Users:** Everyone (Civilian, Lawyer, Judge, Staff, Admin).

#### **A. UI (The Look)**

- **Center Card:** A clean, centered box.
    
- **Inputs:** `Email Address`, `Password`.
    
- **Dropdown:** `Role Selection` is **HIDDEN**. (Do not show it. The system detects the role automatically).
    
- **Button:** "Access Portal".
    
- **Links:** "Register as New Lawyer" | "New User Signup".
    

#### **B. Backend Logic (`POST /api/auth/login`)**

1. **Receive:** `{ email, password }`.
    
2. **Verify:** Check if email exists in `users` table.
    
3. **Decrypt:** Compare hashed password (using `bcrypt`).
    
4. **Tokenize:** If match, generate a **JWT Token** containing: `{ id: "u-123", role: "JUDGE" }`.
    
5. **Respond:** Send the token back. The Frontend reads the `role` inside the token and redirects:
    
    - `JUDGE` $\rightarrow$ `/judge/dashboard`
        
    - `CIVILIAN` $\rightarrow$ `/user/home`
        

#### **C. Database Query**

SQL

```
SELECT id, password_hash, role FROM users WHERE email = '$input_email';
```

---

### **2. Civilian Module: "File a Case" Page**

**Target Users:** Civilians or Lawyers starting a new lawsuit.

#### **A. UI (The Look)**

- **Step 1 (Plaintiff):** Inputs for Name, Address, Phone.
    
- **Step 2 (Defendant):** Inputs for Who you are suing.
    
- **Step 3 (The Plaint):** A large "Drag & Drop" zone to upload the **Petition PDF**.
    
- **Step 4 (Payment):** "Pay Court Fee" button (Mock payment for now).
    

#### **B. Backend Logic (`POST /api/cases/file`)**

1. **Upload:** Middleware (`multer`) intercepts the PDF.
    
2. **Hash:** Calculate `SHA-256` hash of the file (Digital Fingerprint).
    
3. **Store File:** Send the PDF to **MinIO** bucket `case-files`.
    
4. **Generate ID:** Create a `CNR Number` (e.g., `KL-HC-2026-009`).
    
5. **Assign Judge:** (Optional) Round-robin algorithm to assign a random available Judge.
    

#### **C. Database Query**

SQL

```
-- 1. Create the Case Record
INSERT INTO cases (cnr_number, petitioner_id, respondent_name, status, filing_date)
VALUES ('KL-HC-2026-009', 'user_id_from_token', 'John Doe', 'FILED', NOW());

-- 2. Link the File
INSERT INTO evidence_logs (case_id, file_path, file_hash_sha256)
VALUES (1, '/minio/case-files/petition_009.pdf', 'a1b2c3d4...');
```

---

### **3. Lawyer Dashboard: "My Workspace"**

**Target Users:** Advocates.

#### **A. UI (The Look)**

- **Top Bar:** Stats Cards ("Total Cases: 50", "Wins: 35", "Hearings Today: 2").
    
- **Main Table:** A sortable list of active cases.
    
    - _Columns:_ Case Number | Client Name | Next Hearing Date | Status | Action.
        
- **Action Button:** "Upload Vakalatnama" (Power of Attorney) for a new client.
    

#### **B. Backend Logic (`GET /api/lawyer/cases`)**

1. **Auth:** Check JWT. Is user a `LAWYER`?
    
2. **Fetch:** Get all cases where `lawyer_id` matches the user.
    
3. **Enrich:** Join with the `hearings` table to find the next date.
    

#### **C. Database Query**

SQL

```
SELECT c.cnr_number, c.respondent_name, h.next_hearing_date, c.status
FROM cases c
JOIN case_hearings h ON c.id = h.case_id
WHERE c.petitioner_lawyer_id = 'current_lawyer_id'
ORDER BY h.next_hearing_date ASC;
```

---

### **4. Judge Dashboard: "The Cockpit"**

**Target Users:** Judges (High Security).

#### **A. UI (The Look)**

- **Split Screen Layout:**
    
    - **Left Side (30%):** The "Daily Cause List" (Scrollable list of today's 20 cases).
        
    - **Right Side (70%):** **PDF Viewer**. Shows the petition, police report, and evidence.
        
- **Bottom Bar:** "Quick Actions"
    
    - Button: `ADJOURN` (Opens date picker).
        
    - Button: `DISPOSE` (Opens verdict popup).
        
    - Button: `ISSUE WARRANT`.
        

#### **B. Backend Logic (`POST /api/judge/update-status`)**

1. **Validation:** Ensure the user is the assigned Judge for this specific case.
    
2. **Logic:** If `DISPOSE` is clicked:
    
    - Update case status to `CLOSED`.
        
    - Trigger the **"Win/Loss Calculator"** (as discussed before) to update the lawyer's ranking.
        
3. **Notification:** Trigger an SMS/Email to the Civilian ("Your case has been decided").
    

#### **C. Database Query**

SQL

```
UPDATE cases SET status = 'DISPOSED', outcome = 'ALLOWED', judge_notes = 'Evidence proven.'
WHERE id = 505;

-- Auto-update Lawyer Stats (Triggered)
UPDATE lawyer_stats SET wins = wins + 1 WHERE id = 'winning_lawyer_id';
```

---

### **5. Admin Panel: "System Control"**

**Target Users:** You (Super Admin).

#### **A. UI (The Look)**

- **User Management Table:** List of all registered users.
    
    - _Columns:_ Name | Role | Status (Active/Banned) | Actions.
        
- **Approvals Tab:** Pending Lawyer registrations waiting for verification.
    
    - Shows uploaded "Bar Council ID" scan.
        
    - Buttons: `APPROVE` | `REJECT`.
        

#### **B. Backend Logic (`POST /api/admin/verify-lawyer`)**

1. **Input:** `{ lawyer_user_id, status: 'VERIFIED' }`.
    
2. **Action:** Change the lawyer's account status from `PENDING` to `ACTIVE`.
    
3. **Email:** Send "Welcome to Court Justice" email to the lawyer.
    

#### **C. Database Query**

SQL

```
UPDATE users SET is_verified = TRUE WHERE id = 'target_user_id';
```

---

### **6. The Database Schema (The Blueprint)**

Run this in your PostgreSQL to create the tables that support all the UIs above.

SQL

```
-- 1. Users (Everyone lives here)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(50) NOT NULL, -- 'CIVILIAN', 'LAWYER', 'JUDGE', 'ADMIN'
    is_verified BOOLEAN DEFAULT FALSE
);

-- 2. Cases (The core unit)
CREATE TABLE cases (
    id SERIAL PRIMARY KEY,
    cnr_number VARCHAR(50) UNIQUE, -- The fancy ID (KL-HC-2026-009)
    petitioner_id INT REFERENCES users(id),
    lawyer_id INT REFERENCES users(id), -- Assigned Lawyer
    judge_id INT REFERENCES users(id),  -- Assigned Judge
    status VARCHAR(50) DEFAULT 'FILED', -- 'FILED', 'HEARING', 'DISPOSED'
    outcome TEXT, -- 'WIN', 'LOSS', 'SETTLED'
    created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Hearings (The Calendar)
CREATE TABLE hearings (
    id SERIAL PRIMARY KEY,
    case_id INT REFERENCES cases(id),
    hearing_date DATE,
    judge_notes TEXT,
    next_action VARCHAR(100)
);

-- 4. Evidence (The Files in MinIO)
CREATE TABLE evidence (
    id SERIAL PRIMARY KEY,
    case_id INT REFERENCES cases(id),
    file_name VARCHAR(255),
    minio_path VARCHAR(500), -- Path inside MinIO bucket
    file_hash VARCHAR(64) -- Security Fingerprint
);
```

### **Summary of Tech Interaction**

- **React (Frontend):** Draws the boxes and forms.
    
- **Node/Express (Backend):** The traffic cop. It checks if you are allowed to click the button, then tells the Database what to do.
    
- **Postgres (DB):** Remembers the text data (Names, Dates, Status).
    
- **MinIO (Storage):** Remembers the heavy files (PDFs, Videos).