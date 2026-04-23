const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticate, authorize } = require('../middleware/auth');
const axios = require('axios');
const {
    getSystemStats,
    getAllUsers,
    getUserById,
    toggleUserStatus,
    getPendingLawyers,
    verifyLawyer,
    getAuditLogs,
    createJudge
} = require('../controllers/adminController');

// ============================================
// ADMIN SYSTEM MANAGEMENT ROUTES
// ============================================

/**
 * GET /api/admin/stats
 * Get system-wide statistics (users by role, total cases, storage usage)
 */
router.get('/stats', authenticate, authorize('ADMIN'), getSystemStats);

/**
 * GET /api/admin/users
 * Get all registered users with optional filtering
 * Query params: role, verified, search
 */
router.get('/users', authenticate, authorize('ADMIN'), getAllUsers);

/**
 * GET /api/admin/users/:userId
 * Get full details for a single user (role-specific fields included)
 */
router.get('/users/:userId', authenticate, authorize('ADMIN'), getUserById);

/**
 * PATCH /api/admin/users/:userId/status
 * Toggle user account status (activate/deactivate)
 * Body: { is_verified: boolean }
 */
router.patch('/users/:userId/status', authenticate, authorize('ADMIN'), toggleUserStatus);

/**
 * GET /api/admin/pending-lawyers
 * Get lawyers awaiting verification
 */
router.get('/pending-lawyers', authenticate, authorize('ADMIN'), getPendingLawyers);

/**
 * PATCH /api/admin/lawyers/:lawyerId/verify
 * Approve or reject lawyer registration
 * Body: { approved: boolean, rejection_reason?: string }
 */
router.patch('/lawyers/:lawyerId/verify', authenticate, authorize('ADMIN'), verifyLawyer);

/**
 * GET /api/admin/audit-logs
 * Get system audit logs with filtering
 * Query params: action, user_id, limit, offset
 */
router.get('/audit-logs', authenticate, authorize('ADMIN'), getAuditLogs);

/**
 * POST /api/admin/create-judge
 * Create a new judge account
 * Body: { full_name, email, employee_id, court_hall_number, password }
 */
router.post('/create-judge', authenticate, authorize('ADMIN'), createJudge);

// ============================================
// LEGACY ROUTES (Keep for backward compatibility)
// ============================================

// Admin Dashboard: Pending Verifications Queue
router.get('/pending-verifications', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        u.id,
        u.email,
        u.full_name,
        u.phone,
        ls.bar_council_id,
        u.created_at,
        NULL as id_proof_url
      FROM users u
      LEFT JOIN lawyer_stats ls ON u.id = ls.user_id
      WHERE u.role = 'LAWYER' AND u.is_verified = FALSE
      ORDER BY u.created_at ASC
    `);
    
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Dashboard: User Statistics
router.get('/user-statistics', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const [civiliansRes, lawyersRes, casesRes] = await Promise.all([
      db.query(`SELECT COUNT(*) as count FROM users WHERE role = 'CIVILIAN'`),
      db.query(`SELECT COUNT(*) as count FROM users WHERE role = 'LAWYER' AND is_verified = TRUE`),
      db.query(`SELECT COUNT(*) as count FROM cases`)
    ]);
    
    res.json({
      totalCivilians: parseInt(civiliansRes.rows[0].count),
      activeLawyers: parseInt(lawyersRes.rows[0].count),
      totalCasesFiled: parseInt(casesRes.rows[0].count)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Dashboard: System Health Monitor
router.get('/system-health', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const health = {
      server: 'online',
      database: 'connected',
      aiService: 'checking'
    };
    
    // Check database connection
    try {
      await db.query('SELECT 1');
      health.database = 'connected';
    } catch (err) {
      health.database = 'error';
    }
    
    // Check AI service (Qwen model)
    try {
      const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:5000';
      const response = await axios.get(`${aiServiceUrl}/health`, { timeout: 3000 });
      health.aiService = response.data.status === 'ok' ? 'ready' : 'error';
    } catch (err) {
      health.aiService = 'offline';
    }
    
    res.json(health);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Reject lawyer application
router.post('/reject-lawyer', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const { lawyer_user_id } = req.body;
    
    // Delete the lawyer account
    await db.query('DELETE FROM users WHERE id = $1', [lawyer_user_id]);
    
    // TODO: Send rejection email
    
    res.json({ message: 'Lawyer application rejected and account removed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Panel: "System Control" - As per spec
router.get('/users', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        id, 
        email, 
        role, 
        full_name, 
        is_verified,
        created_at
      FROM users
      ORDER BY created_at DESC
    `);
    
    res.json({ users: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get pending lawyer approvals
router.get('/pending-lawyers', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        u.id,
        u.email,
        u.full_name,
        u.phone,
        ls.bar_council_id,
        u.created_at
      FROM users u
      LEFT JOIN lawyer_stats ls ON u.id = ls.user_id
      WHERE u.role = 'LAWYER' AND u.is_verified = FALSE
      ORDER BY u.created_at DESC
    `);
    
    res.json({ pending_lawyers: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify lawyer - As per spec
router.post('/verify-lawyer', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const { lawyer_user_id, status } = req.body;
    
    if (status === 'VERIFIED') {
      // Change lawyer's account status from PENDING to ACTIVE
      await db.query(
        'UPDATE users SET is_verified = TRUE WHERE id = $1',
        [lawyer_user_id]
      );
      
      // TODO: Send "Welcome to Court Justice" email to the lawyer
      
      res.json({ message: 'Lawyer verified successfully' });
    } else {
      res.json({ message: 'Lawyer rejected' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ban/Unban user
router.post('/toggle-user-status', authenticate, authorize('ADMIN'), async (req, res) => {
  try {
    const { user_id, is_verified } = req.body;
    
    await db.query(
      'UPDATE users SET is_verified = $1 WHERE id = $2',
      [is_verified, user_id]
    );
    
    res.json({ message: 'User status updated' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
