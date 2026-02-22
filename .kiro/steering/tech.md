# Technology Stack & Build System

## Architecture

Full-stack court case management system with Docker containerization:

- **Frontend**: React 18 + Vite + Material-UI (Port 5174)
- **Backend API**: Node.js + Express (Port 3000)
- **Database**: PostgreSQL 16 (Port 5433)
- **Object Storage**: MinIO (Ports 9000/9001)
- **Cache**: Redis 7 (Port 6379)

## Frontend Stack

- **Framework**: React 18 with React Router v6
- **Build Tool**: Vite 5.4
- **UI Library**: Material-UI (@mui/material)
- **HTTP Client**: Axios
- **State Management**: React Context API
- **Styling**: CSS with Material-UI theming

## Backend Stack

- **Runtime**: Node.js v24
- **Framework**: Express
- **Authentication**: JWT (jsonwebtoken) with bcryptjs
- **Database Client**: pg (node-postgres)
- **File Upload**: Multer
- **Object Storage**: MinIO SDK
- **Validation**: Express validator
- **CORS**: cors middleware

## Database

- **RDBMS**: PostgreSQL 16
- **Tables**: users, cases, hearings, evidence, lawyer_stats
- **Initialization**: SQL scripts at `backend/src/database/`
- **Connection**: pg Pool with connection pooling

## Object Storage

- **Service**: MinIO (S3-compatible)
- **Bucket**: case-files
- **File Hashing**: SHA-256 for integrity
- **Access**: MinIO SDK with presigned URLs

## Containerization

- **Orchestration**: Docker Compose
- **Services**: 5 containers (postgres, minio, redis, backend, frontend)
- **Networking**: Bridge network (civiceye-network)
- **Volumes**: postgres_data, minio_data
- **Health Checks**: PostgreSQL readiness check

## Common Commands

### Docker (Primary Development Method)

```bash
# Start all services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f [service-name]

# Rebuild specific service
docker-compose up --build [service-name]

# Access PostgreSQL
docker exec -it civiceye-db psql -U civiceye_user -d civiceye
```

### Backend (Local Development)

```bash
# Install dependencies
npm install

# Initialize database
node complete-setup.js

# Start dev server
npm start

# Test database connection
node test-db-connection.js
```

### Frontend (Local Development)

```bash
# Install dependencies
npm install

# Start dev server (Vite)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Backend `.env` file:
- `DB_USER`, `DB_HOST`, `DB_NAME`, `DB_PASSWORD`, `DB_PORT`
- `MINIO_ENDPOINT`, `MINIO_PORT`, `MINIO_ACCESS_KEY`, `MINIO_SECRET_KEY`
- `REDIS_URL`
- `JWT_SECRET`, `JWT_EXPIRES_IN`
- `PORT`, `NODE_ENV`

## Key Configuration

### PostgreSQL
- Port: 5433 (to avoid conflict with local PostgreSQL on 5432)
- User: civiceye_user
- Password: civiceye_pass
- Database: civiceye

### MinIO
- API Port: 9000
- Console Port: 9001
- Access Key: minioadmin
- Secret Key: minioadmin123

### JWT
- Secret: Configurable in .env
- Expiry: 30 days
- Payload: `{ id, role }`

## Deployment

- **Development**: Local Node.js + Docker services
- **Production**: Docker Compose with all services containerized
- **Frontend**: Vite build served by Nginx or Node.js
- **Backend**: PM2 or Docker for process management
