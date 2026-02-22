// backend/routes/noticeRoutes.js
const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
    getUserNotices,
    markNoticeAsRead,
    markAllNoticesAsRead,
    getUnreadCount
} = require('../controllers/noticeController');

/**
 * GET /api/notices
 * Fetch all notices for the authenticated user
 * Sorted by issued_date DESC (newest first)
 */
router.get('/', authenticate, getUserNotices);

/**
 * GET /api/notices/unread-count
 * Get count of unread notices for the authenticated user
 */
router.get('/unread-count', authenticate, getUnreadCount);

/**
 * PATCH /api/notices/:noticeId/read
 * Mark a specific notice as read
 */
router.patch('/:noticeId/read', authenticate, markNoticeAsRead);

/**
 * PATCH /api/notices/mark-all-read
 * Mark all notices as read for the authenticated user
 */
router.patch('/mark-all-read', authenticate, markAllNoticesAsRead);

module.exports = router;
