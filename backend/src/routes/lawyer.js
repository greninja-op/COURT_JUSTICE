const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticate } = require('../middleware/auth');

// Get lawyer statistics
router.get('/stats', authenticate, async (req, res) => {
  try {
    const casesResult = await db.query(
      `SELECT 
        COUNT(*) FILTER (WHERE status IN ('FILED', 'HEARING')) as active,
        COUNT(*) FILTER (WHERE status = 'HEARING') as pending,
        0 as hearings_today
      FROM cases 
      WHERE lawyer_id = $1`,
      [req.user.id]
    );
    
    const stats = {
      active: parseInt(casesResult.rows[0]?.active || 0),
      pending: parseInt(casesResult.rows[0]?.pending || 0),
      hearingsToday: parseInt(casesResult.rows[0]?.hearings_today || 0)
    };
    
    res.json({ stats });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all cases for lawyer (docket)
router.get('/cases', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        c.*,
        u.full_name as client_name,
        h.hearing_date as next_hearing
      FROM cases c
      LEFT JOIN users u ON c.petitioner_id = u.id
      LEFT JOIN LATERAL (
        SELECT hearing_date 
        FROM hearings 
        WHERE case_id = c.id AND hearing_date >= CURRENT_DATE 
        ORDER BY hearing_date ASC 
        LIMIT 1
      ) h ON true
      WHERE c.lawyer_id = $1
      ORDER BY c.filing_date DESC`,
      [req.user.id]
    );
    
    res.json({ cases: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get daily cause list (today's hearings)
router.get('/cause-list', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        c.id,
        c.cnr_number,
        c.case_type,
        c.status,
        u.full_name as client_name,
        h.hearing_date,
        h.hearing_time
      FROM hearings h
      JOIN cases c ON h.case_id = c.id
      LEFT JOIN users u ON c.petitioner_id = u.id
      WHERE c.lawyer_id = $1 
        AND h.hearing_date = CURRENT_DATE
      ORDER BY h.hearing_time ASC`,
      [req.user.id]
    );
    
    res.json({ cases: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all hearings for calendar
router.get('/hearings', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        h.*,
        c.cnr_number,
        c.case_type,
        c.status,
        u.full_name as client_name
      FROM hearings h
      JOIN cases c ON h.case_id = c.id
      LEFT JOIN users u ON c.petitioner_id = u.id
      WHERE c.lawyer_id = $1 
        AND h.hearing_date >= CURRENT_DATE
      ORDER BY h.hearing_date ASC`,
      [req.user.id]
    );
    
    res.json({ hearings: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get clients
router.get('/clients', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT 
        u.id,
        u.full_name,
        u.email,
        u.phone,
        COUNT(c.id) as case_count
      FROM users u
      LEFT JOIN cases c ON c.petitioner_id = u.id AND c.lawyer_id = $1
      WHERE u.linked_lawyer_id = $1 OR c.lawyer_id = $1
      GROUP BY u.id, u.full_name, u.email, u.phone
      ORDER BY u.full_name ASC`,
      [req.user.id]
    );
    
    res.json({ clients: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get notices for lawyer
router.get('/notices', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT n.*
      FROM notices n
      JOIN cases c ON n.case_id = c.id
      WHERE c.lawyer_id = $1
      ORDER BY n.issued_date DESC
      LIMIT 10`,
      [req.user.id]
    );
    
    res.json({ notices: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

// Submit pleading/counter-affidavit
router.post('/submit-pleading', authenticate, async (req, res) => {
  try {
    const { case_id, document_type } = req.body;
    // File upload logic would go here with multer
    // For now, just acknowledge the request
    
    res.json({ message: 'Pleading submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Request adjournment
router.post('/request-adjournment', authenticate, async (req, res) => {
  try {
    const { case_id, reason } = req.body;
    
    // Update hearing status to ADJOURNMENT_REQUESTED
    await db.query(
      `UPDATE hearings 
       SET status = 'ADJOURNMENT_REQUESTED', 
           notes = $1
       WHERE case_id = $2 
         AND hearing_date >= CURRENT_DATE
       ORDER BY hearing_date ASC
       LIMIT 1`,
      [reason, case_id]
    );
    
    res.json({ message: 'Adjournment request submitted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add evidence
router.post('/add-evidence', authenticate, async (req, res) => {
  try {
    const { case_id, description } = req.body;
    // File upload logic would go here with multer
    
    res.json({ message: 'Evidence added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// File Vakalathnama (representation request)
router.post('/file-vakalathnama', authenticate, async (req, res) => {
  try {
    const { case_id } = req.body;
    
    // Update case to link this lawyer
    const result = await db.query(
      `UPDATE cases 
       SET lawyer_id = $1, 
           status = 'REPRESENTATION_PENDING'
       WHERE id = $2
       RETURNING *`,
      [req.user.id, case_id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }
    
    res.json({ message: 'Vakalathnama filed successfully', case: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search judgment repository
router.get('/judgments', authenticate, async (req, res) => {
  try {
    const { search } = req.query;
    
    const result = await db.query(
      `SELECT 
        c.id,
        c.cnr_number,
        c.case_type,
        c.outcome,
        c.judge_notes as judgment_text,
        c.filing_date
      FROM cases c
      WHERE c.status = 'DISPOSED' 
        AND (c.judge_notes ILIKE $1 OR c.case_type ILIKE $1)
      ORDER BY c.filing_date DESC
      LIMIT 50`,
      [`%${search}%`]
    );
    
    res.json({ judgments: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
