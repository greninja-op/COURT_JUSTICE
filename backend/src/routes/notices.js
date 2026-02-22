const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticate } = require('../middleware/auth');

// Get all notices for the current user
router.get('/', authenticate, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT n.*, c.cnr_number
       FROM notices n
       JOIN cases c ON n.case_id = c.id
       WHERE c.petitioner_id = $1
       ORDER BY n.issued_date DESC`,
      [req.user.id]
    );
    
    res.json({ notices: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
