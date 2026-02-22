# Project Structure & Conventions

## Directory Organization

```
court-justice/
├── backend/             # Node.js Express API
├── frontend/            # React + Vite frontend
├── nginx/               # Nginx reverse proxy config
├── OBSIDIAN/            # Project requirements and specs
├── .kiro/               # Kiro AI assistant configuration
└── docker-compose.yml   # Service orchestration
```

## Backend Structure (`backend/`)

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.js      # PostgreSQL connection
│   │   ├── minio.js         # MinIO object storage
│   │   └── redis.js         # Redis cache
│   ├── controllers/         # API controllers
│   │   ├── authController.js
│   │   └── caseController.js
│   ├── middleware/          # Express middleware
│   │   └── auth.js          # JWT authentication
│   ├── routes/              # API route definitions
│   │   ├── auth.js
│   │   ├── cases.js
│   │   ├── lawyer.js
│   │   ├── judge.js
│   │   └── admin.js
│   ├── database/            # Database files
│   │   ├── schema.sql       # Database schema
│   │   └── seed.sql         # Seed data
│   └── server.js            # Express app entry point
├── complete-setup.js        # Database initialization
├── package.json
├── Dockerfile
└── .env
```

**Conventions**:
- RESTful API design with resource-based routes
- Route prefixes: `/api/auth`, `/api/cases`, `/api/lawyer`, `/api/judge`, `/api/admin`
- Controllers handle business logic and database operations
- Middleware for JWT validation and role-based access
- bcryptjs for password hashing (10 rounds)
- JWT tokens contain `{ id, role }` with 30-day expiry

## Frontend Structure (`frontend/`)

```
frontend/
├── public/
│   └── index.html           # HTML entry point
├── src/
│   ├── api/                 # API client
│   │   └── axios.js         # Axios instance with interceptors
│   ├── components/          # Reusable components
│   │   ├── Navbar.jsx       # Navigation with logout
│   │   └── ProtectedRoute.jsx  # Route guard
│   ├── pages/               # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── LawyerRegister.jsx
│   │   ├── Dashboard.jsx    # Civilian dashboard
│   │   ├── LawyerDashboard.jsx
│   │   ├── JudgeDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── CaseFile.jsx     # Case filing form
│   ├── App.jsx              # Main router component
│   ├── main.jsx             # React entry point
│   └── index.css            # Global styles
├── Dockerfile
├── package.json
└── vite.config.js
```

**Conventions**:
- Functional components with React hooks
- React Router v6 for navigation
- Material-UI for component library
- Axios for API calls with centralized instance
- Protected routes require authentication
- Role-based route access control

## Database Structure

**Tables**:
- `users` - User accounts with roles (CIVILIAN, LAWYER, JUDGE, ADMIN)
- `cases` - Court cases with CNR numbers and status
- `hearings` - Scheduled court hearings
- `evidence` - Case evidence files with MinIO paths
- `lawyer_stats` - Lawyer statistics and Bar Council IDs

## API Route Patterns

### Authentication (`/api/auth/*`)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/lawyer-register` - Lawyer registration with Bar ID

### Cases (`/api/cases/*`)
- `POST /api/cases/file` - File new case with PDF upload
- `GET /api/cases/:cnr` - Get case details by CNR
- `GET /api/cases/my-cases` - Get user's cases
- `PUT /api/cases/:id/status` - Update case status

### Lawyer Routes (`/api/lawyer/*`)
- `GET /api/lawyer/cases` - Get assigned cases
- `GET /api/lawyer/stats` - Get lawyer statistics

### Judge Routes (`/api/judge/*`)
- `GET /api/judge/cases` - Get cases for review
- `POST /api/judge/hearing` - Schedule hearing

### Admin Routes (`/api/admin/*`)
- `GET /api/admin/pending-lawyers` - Get unverified lawyers
- `PUT /api/admin/verify-lawyer/:id` - Verify lawyer registration

## Coding Conventions

### JavaScript (Node.js Backend)
- CommonJS modules (`require`/`module.exports`)
- Async/await for database queries
- Express middleware: cors, express.json(), multer for file uploads
- pg (node-postgres) for PostgreSQL
- Environment variables with dotenv

### JavaScript (React Frontend)
- ES6 modules (`import`/`export`)
- Functional components with hooks (useState, useEffect, useContext)
- React Router v6 for navigation
- Material-UI components
- Axios for HTTP requests

## Docker Configuration

- PostgreSQL on port 5433 (to avoid conflict with local PostgreSQL)
- MinIO on ports 9000 (API) and 9001 (Console)
- Redis on port 6379
- Backend on port 3000
- Frontend on port 5174 (Vite dev server)
- Shared network: `civiceye-network`
- Volumes: `postgres_data`, `minio_data`

## File Naming

- React components: PascalCase (e.g., `LawyerDashboard.jsx`)
- JavaScript files: camelCase (e.g., `authController.js`)
- Database files: lowercase with hyphens (e.g., `schema.sql`)
- Config files: lowercase with hyphens (e.g., `docker-compose.yml`)
- Documentation: UPPERCASE (e.g., `README.md`, `PHASE_3_COMPLETE.md`)
