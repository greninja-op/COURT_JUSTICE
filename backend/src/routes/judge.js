const express = require('express');
const router = express.Router();
const db = require('../config/database');
const { authenticate, authorize } = require('../middleware/auth');
const { 
    getJudgeStats,
    getPendingCases, 
    makeCaseDecision 
} = require('../controllers/judgeController');

// ============================================
// JUDGE CASE MANAGEMENT ROUTES
// ============================================

/**
 * GET /api/judge/stats
 * Get dashboard analytics (pending, today's hearings, active caseload, disposed yearly)
 */
router.get('/stats', authenticate, authorize('JUDGE', 'ADMIN'), getJudgeStats);

/**
 * GET /api/judge/pending
 * Fetch all cases with status 'FILED' (pending review)
 * Sorted by urgency and filing date (oldest first)
 */
router.get('/pending', authenticate, authorize('JUDGE', 'ADMIN'), getPendingCases);

/**
 * PATCH /api/judge/:caseId/decision
 * Make a decision on a pending case (ACCEPT or REJECT)
 * Body: { decision: 'ACCEPT' | 'REJECT', rejection_reason?: string }
 */
router.patch('/:caseId/decision', authenticate, authorize('JUDGE', 'ADMIN'), makeCaseDecision);

// ============================================
// EXISTING JUDGE DASHBOARD ROUTES
// ============================================

// Judge Dashboard Stats
router.get('/dashboard-stats', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    // Cases heard today (hearings completed today)
    const heardTodayResult = await db.query(`
      SELECT COUNT(*) as count
      FROM hearings h
      JOIN cases c ON h.case_id = c.id
      WHERE c.judge_id = $1 
        AND h.hearing_date = CURRENT_DATE
        AND h.status = 'COMPLETED'
    `, [req.user.id]);

    // Pending orders (cases with status VERDICT_PENDING)
    const pendingOrdersResult = await db.query(`
      SELECT COUNT(*) as count
      FROM cases
      WHERE judge_id = $1 AND status = 'VERDICT_PENDING'
    `, [req.user.id]);

    // Urgent applications (cases marked as urgent)
    const urgentAppsResult = await db.query(`
      SELECT COUNT(*) as count
      FROM cases
      WHERE judge_id = $1 AND is_urgent = TRUE AND status NOT IN ('DISPOSED', 'CLOSED')
    `, [req.user.id]);

    res.json({
      casesHeardToday: parseInt(heardTodayResult.rows[0].count),
      pendingOrders: parseInt(pendingOrdersResult.rows[0].count),
      urgentApplications: parseInt(urgentAppsResult.rows[0].count)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Today's Cause List - THE PRIORITY
router.get('/todays-cause-list', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        h.id,
        h.case_id,
        h.hearing_date,
        h.hearing_time,
        h.status,
        c.cnr_number,
        c.petitioner_name,
        c.respondent_name,
        c.case_type
      FROM hearings h
      JOIN cases c ON h.case_id = c.id
      WHERE c.judge_id = $1 
        AND h.hearing_date = CURRENT_DATE
        AND h.status IN ('SCHEDULED', 'IN_PROGRESS')
      ORDER BY h.hearing_time ASC
    `, [req.user.id]);
    
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Pending Verdicts Queue
router.get('/pending-verdicts', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        c.id,
        c.cnr_number,
        c.petitioner_name,
        c.respondent_name,
        c.case_type,
        c.status,
        MAX(h.hearing_date) as last_hearing_date
      FROM cases c
      LEFT JOIN hearings h ON c.id = h.case_id
      WHERE c.judge_id = $1 
        AND c.status = 'VERDICT_PENDING'
      GROUP BY c.id, c.cnr_number, c.petitioner_name, c.respondent_name, c.case_type, c.status
      ORDER BY last_hearing_date ASC
    `, [req.user.id]);
    
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Judge Dashboard: "The Cockpit" - As per spec
router.get('/cause-list', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    // Get today's cause list (Daily Cause List)
    const result = await db.query(`
      SELECT 
        c.id,
        c.cnr_number,
        c.petitioner_name,
        c.respondent_name,
        c.status,
        h.hearing_date,
        h.judge_notes
      FROM cases c
      JOIN hearings h ON c.id = h.case_id
      WHERE c.judge_id = $1 
        AND h.hearing_date = CURRENT_DATE
        AND h.status = 'SCHEDULED'
      ORDER BY h.hearing_date ASC
    `, [req.user.id]);
    
    res.json({ cause_list: result.rows });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get case details with evidence
router.get('/case/:id', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    const { id } = req.params;
    
    // Get case details
    const caseResult = await db.query(
      'SELECT * FROM cases WHERE id = $1 AND judge_id = $2',
      [id, req.user.id]
    );
    
    if (caseResult.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found or not assigned to you' });
    }
    
    // Get evidence files
    const evidenceResult = await db.query(
      'SELECT * FROM evidence WHERE case_id = $1',
      [id]
    );
    
    res.json({
      case: caseResult.rows[0],
      evidence: evidenceResult.rows
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get monthly hearings for calendar heatmap
router.get('/hearings/month', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    const { year, month } = req.query;
    
    if (!year || !month) {
      return res.status(400).json({ error: 'Year and month are required' });
    }
    
    // Get all hearings for the specified month
    // Note: This fetches court-wide hearings, not just judge's personal cases
    const result = await db.query(`
      SELECT 
        h.id,
        h.case_id,
        h.hearing_date,
        h.hearing_time,
        h.status,
        h.judge_notes as notes,
        c.cnr_number,
        c.petitioner_name || ' vs ' || c.respondent_name as case_title,
        c.case_type,
        c.status as case_status
      FROM hearings h
      JOIN cases c ON h.case_id = c.id
      WHERE EXTRACT(YEAR FROM h.hearing_date) = $1
        AND EXTRACT(MONTH FROM h.hearing_date) = $2
        AND h.status IN ('SCHEDULED', 'IN_PROGRESS')
      ORDER BY h.hearing_date, h.hearing_time
    `, [year, month]);
    
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update case status (ADJOURN, DISPOSE, ISSUE WARRANT) - As per spec
router.post('/update-status', authenticate, authorize('JUDGE'), async (req, res) => {
  try {
    const { case_id, action, outcome, judge_notes, next_hearing_date } = req.body;
    
    // Validation: Ensure the user is the assigned Judge for this specific case
    const caseCheck = await db.query(
      'SELECT * FROM cases WHERE id = $1 AND judge_id = $2',
      [case_id, req.user.id]
    );
    
    if (caseCheck.rows.length === 0) {
      return res.status(403).json({ error: 'You are not assigned to this case' });
    }
    
    if (action === 'DISPOSE') {
      // Update case status to CLOSED
      await db.query(
        `UPDATE cases 
         SET status = 'DISPOSED', outcome = $1, judge_notes = $2 
         WHERE id = $3`,
        [outcome, judge_notes, case_id]
      );
      
      // Trigger Win/Loss Calculator - Update lawyer stats
      const caseData = caseCheck.rows[0];
      if (caseData.lawyer_id && (outcome === 'WIN' || outcome === 'ALLOWED')) {
        await db.query(
          'UPDATE lawyer_stats SET wins = wins + 1, total_cases = total_cases + 1 WHERE user_id = $1',
          [caseData.lawyer_id]
        );
      } else if (caseData.lawyer_id) {
        await db.query(
          'UPDATE lawyer_stats SET losses = losses + 1, total_cases = total_cases + 1 WHERE user_id = $1',
          [caseData.lawyer_id]
        );
      }
      
      // TODO: Trigger SMS/Email notification to civilian
      
    } else if (action === 'ADJOURN') {
      // Create new hearing date
      await db.query(
        'INSERT INTO hearings (case_id, hearing_date, judge_notes) VALUES ($1, $2, $3)',
        [case_id, next_hearing_date, judge_notes]
      );
      
      await db.query(
        'UPDATE cases SET status = $1, judge_notes = $2 WHERE id = $3',
        ['HEARING', judge_notes, case_id]
      );
    }
    
    res.json({ message: 'Case updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
