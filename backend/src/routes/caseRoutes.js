// backend/routes/caseRoutes.js (Phase 4 spec)
const express = require('express');
const router = express.Router();
const multer = require('multer');
const { authenticate, authorize } = require('../middleware/auth');
const { 
    fileCase, 
    getAllCases, 
    getCaseById, 
    updateCaseStatus,
    uploadEvidence,
    getUserCases,
    getCaseDetails,
    fileLawyerCase
} = require('../controllers/caseController');

// Setup Multer (Store file in RAM temporarily so we can Hash it)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Phase 4 Routes
// The URL: POST /api/cases/file
// 'petition_pdf' is the name of the input field in the frontend form
router.post('/file', authenticate, upload.single('petition_pdf'), fileCase);

// NEW: Lawyer files a new case with petition text and vakalathnama
// POST /api/cases/lawyer/new
router.post('/lawyer/new', authenticate, authorize('LAWYER'), upload.single('vakalathnama'), fileLawyerCase);

// NEW: Get all cases for the authenticated user (For "My Cases" Table)
// GET /api/cases/civilian/my-cases
router.get('/civilian/my-cases', authenticate, getUserCases);

// NEW: Get detailed case information (For View Modal)
// GET /api/cases/details/:caseId
router.get('/details/:caseId', authenticate, getCaseDetails);

// Additional routes for complete case management
router.get('/', authenticate, getAllCases);
router.get('/:id', authenticate, getCaseById);
router.put('/:id', authenticate, updateCaseStatus);
router.post('/evidence', authenticate, upload.single('evidence_file'), uploadEvidence);

module.exports = router;
