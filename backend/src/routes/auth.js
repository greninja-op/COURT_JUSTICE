const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, role, full_name, phone } = req.body;
    
    // Hash password
    const password_hash = await bcrypt.hash(password, 10);
    
    const result = await db.query(
      'INSERT INTO users (email, password_hash, role, full_name, phone) VALUES ($1, $2, $3, $4, $5) RETURNING id, email, role, full_name',
      [email, password_hash, role, full_name, phone]
    );
    
    res.status(201).json({ user: result.rows[0] });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Login (The Gateway) - As per spec
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Step 2: Verify - Check if email exists in users table
    const result = await db.query(
      'SELECT id, password_hash, role, full_name FROM users WHERE email = $1',
      [email]
    );
    
    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    const user = result.rows[0];
    
    // Step 3: Decrypt - Compare hashed password (using bcrypt)
    const isValid = await bcrypt.compare(password, user.password_hash);
    
    if (!isValid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Step 4: Tokenize - Generate JWT Token containing { id, role }
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );
    
    // Step 5: Respond - Send token back
    res.json({
      token,
      user: {
        id: user.id,
        email: email,
        role: user.role,
        full_name: user.full_name
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
