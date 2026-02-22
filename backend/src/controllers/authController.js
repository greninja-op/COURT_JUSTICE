// backend/controllers/authController.js
const db = require('../config/database');
const bcrypt = require('bcryptjs'); // Phase 3 spec
const jwt = require('jsonwebtoken');

// ----------------------------------------------------
// 1. GENERATE TOKEN (The "Digital ID Card")
// ----------------------------------------------------
const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// ----------------------------------------------------
// 2. REGISTER USER (Civilian)
// ----------------------------------------------------
const registerCivilian = async (req, res) => {
    const { full_name, email, password, phone } = req.body;

    try {
        // A. Check if user exists
        const userExists = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // B. Hash the password (Security) - 10 rounds as per spec
        const hashedPassword = await bcrypt.hash(password, 10);

        // C. Insert into DB
        const newUser = await db.query(
            'INSERT INTO users (full_name, email, password_hash, role, phone, is_verified) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, full_name, role',
            [full_name, email, hashedPassword, 'CIVILIAN', phone, true] // Civilians are auto-verified
        );

        // D. Respond with Token
        res.status(201).json({
            id: newUser.rows[0].id,
            name: newUser.rows[0].full_name,
            role: newUser.rows[0].role,
            token: generateToken(newUser.rows[0].id, 'CIVILIAN')
        });

    } catch (error) {
        console.error('Register Civilian Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

// ----------------------------------------------------
// 3. REGISTER LAWYER (Complex Transaction)
// ----------------------------------------------------
const registerLawyer = async (req, res) => {
    const { full_name, email, password, phone, bar_council_id, specialization } = req.body;
    
    // Start a Transaction (Safety Net)
    const client = await db.pool.connect();
    
    try {
        await client.query('BEGIN'); // Start recording

        // A. Check Email
        const userExists = await client.query('SELECT * FROM users WHERE email = $1', [email]);
        if (userExists.rows.length > 0) {
            await client.query('ROLLBACK');
            return res.status(400).json({ message: 'User already exists' });
        }

        // B. Hash Password (10 rounds as per spec)
        const hashedPassword = await bcrypt.hash(password, 10);

        // C. Insert User (Role = LAWYER, Verified = FALSE)
        const newUser = await client.query(
            'INSERT INTO users (full_name, email, password_hash, role, phone, is_verified) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
            [full_name, email, hashedPassword, 'LAWYER', phone, false] 
        );
        const userId = newUser.rows[0].id;

        // D. Insert Lawyer Stats (using our existing table structure)
        await client.query(
            'INSERT INTO lawyer_stats (user_id, bar_council_id, total_cases, wins, losses) VALUES ($1, $2, $3, $4, $5)',
            [userId, bar_council_id, 0, 0, 0]
        );

        await client.query('COMMIT'); // Save everything
        
        res.status(201).json({ 
            message: 'Registration successful! Please wait for Admin approval.',
            userId: userId
        });

    } catch (error) {
        await client.query('ROLLBACK'); // Undo everything if error
        console.error('Register Lawyer Error:', error);
        res.status(500).json({ message: 'Registration Failed: ' + error.message });
    } finally {
        client.release();
    }
};

// ----------------------------------------------------
// 4. LOGIN (For Everyone)
// ----------------------------------------------------
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // A. Find User
        const user = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (user.rows.length === 0) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // B. Check Password
        const isMatch = await bcrypt.compare(password, user.rows[0].password_hash);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const userData = user.rows[0];

        // C. Respond with token and user info
        res.json({
            id: userData.id,
            name: userData.full_name,
            email: userData.email,
            role: userData.role,
            is_verified: userData.is_verified,
            token: generateToken(userData.id, userData.role)
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { registerCivilian, registerLawyer, loginUser };
