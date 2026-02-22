// backend/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
    getUserProfile,
    updateUserProfile
} = require('../controllers/userController');

/**
 * GET /api/users/profile
 * Get the authenticated user's profile information
 */
router.get('/profile', authenticate, getUserProfile);

/**
 * PUT /api/users/profile
 * Update the authenticated user's profile information
 * Accepts: full_name, phone, address, email, current_password, new_password
 */
router.put('/profile', authenticate, updateUserProfile);

module.exports = router;
