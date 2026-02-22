# Court Justice - System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         USERS                                │
│  Civilian  │  Lawyer  │  Judge  │  Admin                    │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Login   │  │  Case    │  │  Lawyer  │  │  Judge   │   │
│  │  Page    │  │  Filing  │  │  Dash    │  │  Cockpit │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  Port: 5173  │  Tech: React + Vite + Material-UI           │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/REST + JWT
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  BACKEND (Node.js)                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Routes                               │  │
│  │  /auth  │  /cases  │  /lawyer  │  /judge  │  /admin  │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │           Middleware (JWT Auth + RBAC)                │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
│  Port: 3000  │  Tech: Express + JWT + bcrypt               │
└───────┬──────────────────┬──────────────────┬──────────────┘
        │                  │                  │
        ▼                  ▼                  ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  PostgreSQL  │  │    MinIO     │  │    Redis     │
│   Database   │  │ File Storage │  │    Cache     │
├──────────────┤  ├──────────────┤  ├──────────────┤
│ • users      │  │ • case-files │  │ • sessions   │
│ • cases      │  │ • evidence   │  │ • temp data  │
│ • hearings   │  │ • documents  │  │              │
│ • evidence   │  │              │  │              │
│ • lawyer_    │  │              │  │              │
│   stats      │  │              │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
  Port: 5432       Port: 9000        Port: 6379
```

## Request Flow

### 1. User Login Flow
```
User enters email/password
        ↓
Frontend sends POST /api/auth/login
        ↓
Backend queries users table
        ↓
bcrypt verifies password
        ↓
Generate JWT with { id, role }
        ↓
Frontend stores token
        ↓
Frontend reads role from token
        ↓
Redirect based on role:
  - CIVILIAN → /dashboard
  - LAWYER → /lawyer/dashboard
  - JUDGE → /judge/dashboard
  - ADMIN → /admin/dashboard
```

### 2. Case Filing Flow
```
Civilian fills 4-step form
        ↓
Step 1: Plaintiff details
Step 2: Defendant details
Step 3: Upload PDF (drag & drop)
Step 4: Mock payment
        ↓
Frontend sends multipart/form-data
        ↓
Backend middleware verifies JWT
        ↓
multer processes file upload
        ↓
Calculate SHA-256 hash
        ↓
Generate CNR number (KL-HC-YYYY-NNN)
        ↓
Upload PDF to MinIO bucket
        ↓
Insert case record in database
        ↓
Insert evidence record with hash
        ↓
Return success with CNR number
```

### 3. Judge Decision Flow
```
Judge views daily cause list
        ↓
Clicks on a case
        ↓
Backend fetches case + evidence
        ↓
Judge reviews documents
        ↓
Judge clicks action button:
  - ADJOURN
  - DISPOSE
  - ISSUE WARRANT
        ↓
Dialog opens with form
        ↓
Judge fills details
        ↓
Frontend sends POST /api/judge/update-status
        ↓
Backend validates judge assignment
        ↓
Update case status
        ↓
If DISPOSE:
  - Update lawyer_stats (wins/losses)
  - Trigger notification (TODO)
        ↓
Return success
```

## Data Flow Diagram

```
┌──────────────┐
│   Browser    │
│  (Frontend)  │
└──────┬───────┘
       │
       │ 1. POST /api/cases/file
       │    (multipart/form-data)
       ▼
┌──────────────────────────────────────┐
│         Express Server               │
│  ┌────────────────────────────────┐ │
│  │  Middleware Stack              │ │
│  │  1. CORS                       │ │
│  │  2. JSON Parser                │ │
│  │  3. JWT Verify (authenticate)  │ │
│  │  4. Role Check (authorize)     │ │
│  └────────────────────────────────┘ │
│  ┌────────────────────────────────┐ │
│  │  Route Handler                 │ │
│  │  1. multer processes file      │ │
│  │  2. crypto hashes file         │ │
│  │  3. Generate CNR               │ │
│  └────────────────────────────────┘ │
└───┬──────────────┬─────────────┬───┘
    │              │             │
    │ 2. Upload    │ 3. Insert   │ 4. Insert
    │    PDF       │    case     │    evidence
    ▼              ▼             ▼
┌─────────┐  ┌──────────┐  ┌──────────┐
│  MinIO  │  │PostgreSQL│  │PostgreSQL│
│ Bucket  │  │  cases   │  │ evidence │
└─────────┘  └──────────┘  └──────────┘
```

## Database Schema Relationships

```
┌─────────────────┐
│     users       │
│─────────────────│
│ id (PK)         │◄─────┐
│ email           │      │
│ password_hash   │      │
│ role            │      │
│ full_name       │      │
│ is_verified     │      │
└─────────────────┘      │
         ▲               │
         │               │
         │               │
┌────────┴────────┐      │
│  lawyer_stats   │      │
│─────────────────│      │
│ id (PK)         │      │
│ user_id (FK)    │──────┘
│ wins            │
│ losses          │
│ total_cases     │
└─────────────────┘

┌─────────────────┐
│     cases       │
│─────────────────│
│ id (PK)         │◄─────┐
│ cnr_number      │      │
│ petitioner_id   │──────┼──► users.id
│ lawyer_id       │──────┼──► users.id
│ judge_id        │──────┘
│ status          │
│ outcome         │
└────────┬────────┘
         │
         │
┌────────┴────────┐      ┌─────────────────┐
│   hearings      │      │    evidence     │
│─────────────────│      │─────────────────│
│ id (PK)         │      │ id (PK)         │
│ case_id (FK)    │◄─────┤ case_id (FK)    │
│ hearing_date    │      │ file_name       │
│ judge_notes     │      │ minio_path      │
│ status          │      │ file_hash       │
└─────────────────┘      └─────────────────┘
```

## Security Layers

```
┌─────────────────────────────────────────────┐
│  Layer 1: Frontend Validation               │
│  - Form validation                          │
│  - File type checking                       │
│  - Token storage                            │
└──────────────────┬──────────────────────────┘
                   ▼
┌─────────────────────────────────────────────┐
│  Layer 2: Network Security                  │
│  - HTTPS (production)                       │
│  - CORS configuration                       │
│  - Rate limiting (TODO)                     │
└──────────────────┬──────────────────────────┘
                   ▼
┌─────────────────────────────────────────────┐
│  Layer 3: Authentication                    │
│  - JWT verification                         │
│  - Token expiration check                   │
│  - bcrypt password hashing                  │
└──────────────────┬──────────────────────────┘
                   ▼
┌─────────────────────────────────────────────┐
│  Layer 4: Authorization                     │
│  - Role-based access control                │
│  - Resource ownership check                 │
│  - Judge assignment validation              │
└──────────────────┬──────────────────────────┘
                   ▼
┌─────────────────────────────────────────────┐
│  Layer 5: Data Integrity                    │
│  - SHA-256 file hashing                     │
│  - Database constraints                     │
│  - Foreign key relationships                │
└─────────────────────────────────────────────┘
```

## Component Interaction

### Frontend Components
```
App.jsx (Router)
    │
    ├─► Login.jsx
    │       └─► POST /api/auth/login
    │
    ├─► Dashboard.jsx (Civilian)
    │       └─► Navigation cards
    │
    ├─► CaseFile.jsx
    │       ├─► Stepper component
    │       ├─► Drag & Drop zone
    │       └─► POST /api/cases/file
    │
    ├─► LawyerDashboard.jsx
    │       ├─► Stats cards
    │       ├─► Case table
    │       └─► GET /api/lawyer/cases
    │
    ├─► JudgeDashboard.jsx
    │       ├─► Cause list (left)
    │       ├─► Case viewer (right)
    │       ├─► Action dialogs
    │       ├─► GET /api/judge/cause-list
    │       └─► POST /api/judge/update-status
    │
    └─► AdminDashboard.jsx
            ├─► User table tab
            ├─► Approvals tab
            ├─► GET /api/admin/users
            └─► POST /api/admin/verify-lawyer
```

### Backend Routes
```
server.js
    │
    ├─► /api/auth (auth.js)
    │       ├─► POST /login
    │       └─► POST /register
    │
    ├─► /api/cases (cases.js)
    │       ├─► POST /file [authenticate]
    │       └─► GET / [authenticate]
    │
    ├─► /api/lawyer (lawyer.js)
    │       ├─► GET /cases [authenticate, authorize('LAWYER')]
    │       └─► POST /vakalatnama [authenticate, authorize('LAWYER')]
    │
    ├─► /api/judge (judge.js)
    │       ├─► GET /cause-list [authenticate, authorize('JUDGE')]
    │       ├─► GET /case/:id [authenticate, authorize('JUDGE')]
    │       └─► POST /update-status [authenticate, authorize('JUDGE')]
    │
    └─► /api/admin (admin.js)
            ├─► GET /users [authenticate, authorize('ADMIN')]
            ├─► GET /pending-lawyers [authenticate, authorize('ADMIN')]
            ├─► POST /verify-lawyer [authenticate, authorize('ADMIN')]
            └─► POST /toggle-user-status [authenticate, authorize('ADMIN')]
```

## Deployment Architecture (Production)

```
                    Internet
                       │
                       ▼
              ┌────────────────┐
              │  Load Balancer │
              │   (nginx)      │
              └────────┬───────┘
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
┌─────────────────┐         ┌─────────────────┐
│  Frontend       │         │  Backend        │
│  (Static)       │         │  (Node.js)      │
│  Port: 80/443   │         │  Port: 3000     │
└─────────────────┘         └────────┬────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    ▼                ▼                ▼
            ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
            │  PostgreSQL  │ │    MinIO     │ │    Redis     │
            │  (Primary)   │ │  (Cluster)   │ │  (Cluster)   │
            └──────┬───────┘ └──────────────┘ └──────────────┘
                   │
                   ▼
            ┌──────────────┐
            │  PostgreSQL  │
            │  (Replica)   │
            └──────────────┘
```

## Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 | UI framework |
| UI Library | Material-UI 5 | Component library |
| Build Tool | Vite | Fast dev server & bundler |
| Routing | React Router 6 | Client-side routing |
| HTTP Client | Axios | API requests |
| Backend | Node.js 18 | Runtime |
| Framework | Express 4 | Web framework |
| Database | PostgreSQL 14 | Relational database |
| File Storage | MinIO | S3-compatible storage |
| Cache | Redis | Session & temp data |
| Auth | JWT | Stateless authentication |
| Password | bcrypt | Password hashing |
| File Upload | multer | Multipart form handling |
| Hashing | crypto | SHA-256 file integrity |

## Scalability Considerations

### Horizontal Scaling
- Backend: Multiple Node.js instances behind load balancer
- Database: Read replicas for queries
- MinIO: Distributed mode for file storage
- Redis: Cluster mode for caching

### Vertical Scaling
- Increase server resources (CPU, RAM)
- Optimize database queries with indexes
- Implement connection pooling
- Add caching layers

### Performance Optimizations
- Database indexes on frequently queried columns
- Redis caching for user sessions
- CDN for static frontend assets
- Lazy loading for large file lists
- Pagination for case lists
- Background jobs for notifications

---

This architecture provides a solid foundation for a production-ready court case management system with clear separation of concerns, security layers, and scalability options.
