# Project LEXINODE - Judicial Management System

A decentralized, microservices-based court management system built with 100% open-source technologies.

## Tech Stack

- **Frontend**: React (Vite), Material UI
- **Backend**: Node.js (Express)
- **Database**: PostgreSQL
- **Storage**: MinIO (S3-compatible)
- **Cache**: Redis
- **Container**: Docker & Docker Compose

## Quick Start

### Prerequisites
- Docker Desktop installed and running
- Node.js 18+ (for local development)

### Automated Setup (Recommended)
1. **Start Docker Desktop** (wait for it to fully start)
2. Run: `start-everything.bat` (Windows) or `./start-everything.sh` (Linux/Mac)
3. The script will:
   - Start all Docker services
   - Initialize the database
   - Create test user account
4. Start the application:
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm start

   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```
5. Open http://localhost:5173 and login with:
   - Email: `qwerty@gmail.com`
   - Password: `12345678`

### Manual Setup
1. Start Docker: `docker-compose up -d`
2. Setup database: `cd backend && node complete-setup.js`
3. Start backend: `npm start` (in backend folder)
4. Start frontend: `npm run dev` (in frontend folder)

### Access Points
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- MinIO Console: http://localhost:9001 (minioadmin / minioadmin123)
- PostgreSQL: localhost:5432 (civiceye_user / civiceye_pass)

## Development Roadmap

- [x] Phase 1: Infrastructure Setup
- [x] Phase 1.5: Backend API & Authentication (OBSIDIAN/1.md)
- [x] Phase 2: Database Schema & User Management (OBSIDIAN/2.md)
- [x] Phase 3: Authentication System with Controllers (OBSIDIAN/3.md)
- [x] Phase 4: Case Filing with File Upload (OBSIDIAN/4.md)
- [x] Phase 5: Frontend Setup with React & Material-UI (OBSIDIAN/5.md)
- [x] Phase 6: Dashboards & Backend Integration (OBSIDIAN/6.md)
- [ ] Phase 7: TBD (see OBSIDIAN folder for next phase)

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── routes/        # API endpoints (auth, cases, lawyer, judge, admin)
│   │   ├── middleware/    # JWT authentication
│   │   ├── config/        # Database, Redis, MinIO config
│   │   └── database/      # SQL schema and seeds
│   ├── complete-setup.js  # Automated database setup
│   └── .env              # Environment variables
├── frontend/
│   └── src/
│       ├── pages/        # React pages (Login, Register, Dashboards)
│       └── App.jsx       # Main app with routing
├── docker-compose.yml    # All services configuration
└── start-everything.bat  # Quick start script

```

## Features Implemented

✅ User authentication (JWT + bcryptjs)  
✅ Controller-based architecture (Phase 3 & 4)  
✅ Transaction-based lawyer registration  
✅ Role-based access control (CIVILIAN, LAWYER, JUDGE, ADMIN)  
✅ Separate civilian and lawyer signup endpoints  
✅ Admin approval workflow for lawyers  
✅ Case filing with PDF upload (Phase 4)  
✅ SHA-256 file hashing for security (Phase 4)  
✅ MinIO object storage integration (Phase 4)  
✅ **React frontend with Vite (Phase 5)**  
✅ **Material-UI professional design (Phase 5)**  
✅ **API bridge with automatic token attachment (Phase 5)**  
✅ **Role-based routing (Phase 5)**  
✅ CNR number generation (KL-HC-YYYY-NNNNNN)  
✅ Evidence upload and tracking  
✅ Hearing scheduling  
✅ Complete dashboards for all user roles  

## Quick Start

### Prerequisites
- Docker Desktop installed and running
- Node.js 18+ (for local development)

### Start Everything
```bash
# 1. Start Docker Desktop (manually)

# 2. Start all services
docker-compose up -d

# 3. Setup database
cd backend
node complete-setup.js

# 4. Start backend (new terminal)
cd backend
npm start

# 5. Start frontend (new terminal)
cd frontend
npm run dev

# 6. Open browser
http://localhost:5173
```

### Test Login
```
Email: qwerty@gmail.com
Password: 12345678
Role: LAWYER
```  

## API Endpoints

### Authentication (Phase 3)
- `POST /api/auth/signup/civilian` - Register civilian
- `POST /api/auth/signup/lawyer` - Register lawyer
- `POST /api/auth/login` - Login (all roles)

### Cases (Phase 4)
- `POST /api/cases/file` - File new case with PDF
- `GET /api/cases` - List all cases
- `GET /api/cases/:id` - Get case details
- `PUT /api/cases/:id` - Update case status
- `POST /api/cases/evidence` - Upload additional evidence

### Lawyer
- `GET /api/lawyer/stats` - Get statistics
- `GET /api/lawyer/cases` - Get assigned cases

### Judge
- `GET /api/judge/cases` - Get assigned cases
- `PUT /api/judge/cases/:id` - Update case

### Admin
- `GET /api/admin/users` - List users
- `PUT /api/admin/users/:id/verify` - Verify user  

## Troubleshooting

**Docker not starting?**
- Make sure Docker Desktop is running
- Check if ports 3000, 5173, 5432, 9000 are available

**Database connection failed?**
- Run: `docker-compose down && docker-compose up -d`
- Wait 10 seconds for PostgreSQL to initialize
- Run: `cd backend && node complete-setup.js`

**Port 3000 already in use?**
- Run: `netstat -ano | findstr :3000`
- Kill the process: `taskkill /F /PID <PID>`

For detailed setup instructions, see: `PHASE_2_SETUP_INSTRUCTIONS.md`

## License

Open Source (FOSS)
