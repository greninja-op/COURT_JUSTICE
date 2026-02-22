const express = require('express');
const router = express.Router();
const multer = require('multer');
const crypto = require('crypto');
const db = require('../config/database');
const minioClient = require('../config/minio');
const { authenticate } = require('../middleware/auth');

const upload = multer({ storage: multer.memoryStorage() });

// File a new case (Civilian Module) - As per spec
router.post('/file', authenticate, upload.single('petition_pdf'), async (req, res) => {
  try {
    const {
      petitioner_name,
      petitioner_address,
      petitioner_phone,
      respondent_name,
      respondent_address,
      case_type,
      case_description
    } = req.body;
    
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ error: 'Petition PDF is required' });
    }
    
    // Step 2: Hash - Calculate SHA-256 hash of the file (Digital Fingerprint)
    const file_hash = crypto.createHash('sha256').update(file.buffer).digest('hex');
    
    // Step 4: Generate ID - Create a CNR Number (e.g., KL-HC-2026-009)
    const year = new Date().getFullYear();
    const countResult = await db.query(
      'SELECT COUNT(*) FROM cases WHERE EXTRACT(YEAR FROM filing_date) = $1',
      [year]
    );
    const caseNumber = String(parseInt(countResult.rows[0].count) + 1).padStart(6, '0');
    const cnr_number = `KL-HC-${year}-${caseNumber}`;
    
    // Step 3: Store File - Send the PDF to MinIO bucket 'case-files'
    const minio_path = `${cnr_number}/petition_${caseNumber}.pdf`;
    await minioClient.putObject('case-files', minio_path, file.buffer, file.size);
    
    // Step 1: Create the Case Record
    const caseResult = await db.query(
      `INSERT INTO cases (cnr_number, petitioner_id, petitioner_name, respondent_name, case_type, case_description, status, filing_date)
       VALUES ($1, $2, $3, $4, $5, $6, 'FILED', NOW()) RETURNING *`,
      [cnr_number, req.user.id, petitioner_name, respondent_name, case_type || 'CIVIL', case_description]
    );
    
    // Step 2: Link the File
    await db.query(
      `INSERT INTO evidence (case_id, file_name, minio_path, file_hash, file_size, uploaded_by)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [caseResult.rows[0].id, file.originalname, minio_path, file_hash, file.size, req.user.id]
    );
    
    res.status(201).json({ 
      message: 'Case filed successfully',
      case: caseResult.rows[0] 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all cases
router.get('/', authenticate, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM cases ORDER BY filing_date DESC');
    res.json({ cases: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get my cases (for civilians) - MUST come before /:id route
router.get('/my-cases', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        c.id,
        c.cnr_number,
        c.case_type,
        c.petitioner_name,
        c.respondent_name,
        c.status,
        c.filing_date,
        c.outcome
      FROM cases c
      WHERE c.petitioner_id = $1
      ORDER BY c.filing_date DESC`,
      [req.user.id]
    );
    res.json({ cases: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get recent activity - MUST come before /:id route
router.get('/recent-activity', authenticate, async (req, res) => {
  try {
    const activities = [];
    res.json({ activities });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get next hearing - MUST come before /:id route
router.get('/next-hearing', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT c.cnr_number, h.hearing_date, h.hearing_time
       FROM hearings h
       JOIN cases c ON h.case_id = c.id
       WHERE c.petitioner_id = $1 AND h.hearing_date >= CURRENT_DATE
       ORDER BY h.hearing_date ASC
       LIMIT 1`,
      [req.user.id]
    );
    
    res.json({ hearing: result.rows[0] || null });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get case by ID - MUST come after specific routes
router.get('/:id', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM cases WHERE id = $1`,
      [req.params.id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    res.json({ case: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get case timeline
router.get('/:id/timeline', authenticate, async (req, res) => {
  try {
    const timeline = [
      {
        date: new Date(),
        title: 'Case Filed',
        description: 'Case petition submitted successfully'
      }
    ];
    res.json({ timeline });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get case documents
router.get('/:id/documents', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM evidence WHERE case_id = $1 ORDER BY uploaded_at DESC`,
      [req.params.id]
    );
    res.json({ documents: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get case hearings
router.get('/:id/hearings', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT * FROM hearings WHERE case_id = $1 ORDER BY hearing_date ASC`,
      [req.params.id]
    );
    res.json({ hearings: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
