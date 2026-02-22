const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticate } = require('../middleware/auth');

// Update user profile
router.put('/profile', authenticate, async (req, res) => {
  try {
    const { full_name, email, phone, address, linked_lawyer_id } = req.body;
    
    const result = await db.query(
      `UPDATE users 
       SET full_name = $1, email = $2, phone = $3, address = $4, linked_lawyer_id = $5
       WHERE id = $6
       RETURNING id, full_name, email, phone, address, role`,
      [full_name, email, phone, address, linked_lawyer_id, req.user.id]
    );
    
    res.json({ user: result.rows[0] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
