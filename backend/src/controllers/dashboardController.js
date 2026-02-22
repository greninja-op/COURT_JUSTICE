// backend/controllers/dashboardController.js
const db = require('../config/database');

// GET DASHBOARD METRICS (For Civilian Dashboard)
const getDashboardMetrics = async (req, res) => {
    const userId = req.user.id; // From JWT token via authenticate middleware
    
    try {
        // Get total cases count
        const totalResult = await db.query(
            `SELECT COUNT(*) as count FROM cases WHERE petitioner_id = $1`,
            [userId]
        );
        
        // Get active cases (FILED, HEARING status)
        const activeResult = await db.query(
            `SELECT COUNT(*) as count FROM cases 
             WHERE petitioner_id = $1 
             AND status IN ('FILED', 'HEARING')`,
            [userId]
        );
        
        // Get pending cases (VERDICT_PENDING status)
        const pendingResult = await db.query(
            `SELECT COUNT(*) as count FROM cases 
             WHERE petitioner_id = $1 
             AND status = 'VERDICT_PENDING'`,
            [userId]
        );
        
        // Get closed cases (DISPOSED, CLOSED status)
        const closedResult = await db.query(
            `SELECT COUNT(*) as count FROM cases 
             WHERE petitioner_id = $1 
             AND status IN ('DISPOSED', 'CLOSED')`,
            [userId]
        );
        
        res.json({
            success: true,
            metrics: {
                totalCases: parseInt(totalResult.rows[0].count),
                activeCases: parseInt(activeResult.rows[0].count),
                pendingCases: parseInt(pendingResult.rows[0].count),
                closedCases: parseInt(closedResult.rows[0].count)
            }
        });
    } catch (err) {
        console.error('Get Dashboard Metrics Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch dashboard metrics'
        });
    }
};

module.exports = {
    getDashboardMetrics
};
