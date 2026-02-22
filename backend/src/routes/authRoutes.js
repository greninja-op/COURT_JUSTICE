// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerCivilian, registerLawyer, loginUser } = require('../controllers/authController');

// Define the URLs (Phase 3 spec)
router.post('/signup/civilian', registerCivilian);
router.post('/signup/lawyer', registerLawyer);
router.post('/login', loginUser);

// Keep backward compatibility with existing routes
router.post('/register', registerCivilian); // Alias for civilian registration
router.post('/register-lawyer', registerLawyer); // Alias for lawyer registration

module.exports = router;
