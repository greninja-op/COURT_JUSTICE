# Court Justice Product Overview

Court Justice is a comprehensive court case management system that digitizes and streamlines the judicial process.

## Core Features

1. **Case Filing** - Citizens can file new cases with petition PDF uploads, case details, and respondent information. System generates unique CNR numbers for tracking.

2. **Case Tracking** - Real-time case status tracking with hearing schedules, evidence management, and case history.

3. **Lawyer Registration** - Specialized registration for lawyers with Bar Council ID verification and approval workflow.

4. **Role-Based Dashboards** - Separate interfaces for civilians, lawyers, judges, and administrators with role-specific functionality.

5. **Evidence Management** - Secure file upload and storage using MinIO with SHA-256 hashing for integrity.

## Key Features

- JWT-based authentication with 30-day token expiry
- Role-based access control (CIVILIAN, LAWYER, JUDGE, ADMIN)
- CNR number generation (KL-HC-YYYY-NNNNNN format)
- Transaction-based lawyer registration with rollback
- Secure file storage with MinIO object storage
- PostgreSQL database with comprehensive schema

## Target Users

- **Civilians**: File cases, track case status, view hearing schedules
- **Lawyers**: Manage client cases, view assigned cases, access case documents
- **Judges**: Review cases, schedule hearings, make judgments
- **Administrators**: Verify lawyer registrations, manage system users, oversee operations
