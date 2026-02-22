// backend/controllers/noticeController.js
const db = require('../config/database');

/**
 * GET USER NOTICES
 * Fetches all notices for the authenticated user
 * Sorted by issued_date in descending order (newest first)
 */
const getUserNotices = async (req, res) => {
    const userId = req.user.id; // From JWT token via authenticate middleware
    
    try {
        const result = await db.query(
            `SELECT 
                n.id,
                n.title,
                n.message,
                n.type,
                n.read_status,
                n.issued_date,
                n.file_url,
                n.case_id,
                c.cnr_number
            FROM notices n
            LEFT JOIN cases c ON n.case_id = c.id
            WHERE n.user_id = $1
            ORDER BY n.issued_date DESC`,
            [userId]
        );
        
        res.json({
            success: true,
            notices: result.rows
        });
    } catch (err) {
        console.error('Get User Notices Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch notices'
        });
    }
};

/**
 * MARK NOTICE AS READ
 * Updates a specific notice's read_status to true
 */
const markNoticeAsRead = async (req, res) => {
    const { noticeId } = req.params;
    const userId = req.user.id; // From JWT token
    
    try {
        // Update notice and verify it belongs to the user
        const result = await db.query(
            `UPDATE notices 
             SET read_status = TRUE
             WHERE id = $1 AND user_id = $2
             RETURNING id, read_status`,
            [noticeId, userId]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Notice not found or access denied'
            });
        }
        
        res.json({
            success: true,
            message: 'Notice marked as read',
            notice: result.rows[0]
        });
    } catch (err) {
        console.error('Mark Notice As Read Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to update notice'
        });
    }
};

/**
 * MARK ALL NOTICES AS READ
 * Updates all unread notices for the user to read status
 */
const markAllNoticesAsRead = async (req, res) => {
    const userId = req.user.id; // From JWT token
    
    try {
        const result = await db.query(
            `UPDATE notices 
             SET read_status = TRUE
             WHERE user_id = $1 AND read_status = FALSE
             RETURNING id`,
            [userId]
        );
        
        res.json({
            success: true,
            message: `${result.rows.length} notices marked as read`,
            count: result.rows.length
        });
    } catch (err) {
        console.error('Mark All Notices As Read Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to update notices'
        });
    }
};

/**
 * GET UNREAD NOTICE COUNT
 * Returns the count of unread notices for the user
 */
const getUnreadCount = async (req, res) => {
    const userId = req.user.id; // From JWT token
    
    try {
        const result = await db.query(
            `SELECT COUNT(*) as count 
             FROM notices 
             WHERE user_id = $1 AND read_status = FALSE`,
            [userId]
        );
        
        res.json({
            success: true,
            unreadCount: parseInt(result.rows[0].count)
        });
    } catch (err) {
        console.error('Get Unread Count Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch unread count'
        });
    }
};

module.exports = {
    getUserNotices,
    markNoticeAsRead,
    markAllNoticesAsRead,
    getUnreadCount
};
