// backend/routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const { getDashboardMetrics } = require('../controllers/dashboardController');

// GET /api/dashboard/metrics
// Get dashboard summary statistics for authenticated user
router.get('/metrics', authenticate, getDashboardMetrics);

module.exports = router;
