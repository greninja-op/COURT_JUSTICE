// backend/controllers/adminController.js
const db = require('../config/database');

/**
 * GET SYSTEM-WIDE STATISTICS
 * Returns comprehensive system overview for admin dashboard
 */
const getSystemStats = async (req, res) => {
    try {
        // Get user counts by role
        const userStatsResult = await db.query(`
            SELECT 
                role,
                COUNT(*) as count
            FROM users
            GROUP BY role
        `);
        
        // Get case counts by status
        const caseStatsResult = await db.query(`
            SELECT 
                status,
                COUNT(*) as count
            FROM cases
            GROUP BY status
        `);
        
        // Get total evidence files count (storage usage proxy)
        const filesResult = await db.query(`
            SELECT 
                COUNT(*) as file_count
            FROM evidence
        `);
        
        // Get verified vs unverified lawyers
        const lawyerStatsResult = await db.query(`
            SELECT 
                is_verified,
                COUNT(*) as count
            FROM users
            WHERE role = 'LAWYER'
            GROUP BY is_verified
        `);
        
        // Format user stats
        const userStats = {
            civilian: 0,
            lawyer: 0,
            judge: 0,
            admin: 0
        };
        
        userStatsResult.rows.forEach(row => {
            userStats[row.role.toLowerCase()] = parseInt(row.count);
        });
        
        // Format case stats
        const caseStats = {
            filed: 0,
            hearing: 0,
            disposed: 0,
            closed: 0
        };
        
        caseStatsResult.rows.forEach(row => {
            caseStats[row.status.toLowerCase()] = parseInt(row.count);
        });
        
        // Format lawyer stats
        let verifiedLawyers = 0;
        let pendingLawyers = 0;
        
        lawyerStatsResult.rows.forEach(row => {
            if (row.is_verified) {
                verifiedLawyers = parseInt(row.count);
            } else {
                pendingLawyers = parseInt(row.count);
            }
        });
        
        res.json({
            success: true,
            stats: {
                users: {
                    total: userStats.civilian + userStats.lawyer + userStats.judge + userStats.admin,
                    civilian: userStats.civilian,
                    lawyer: userStats.lawyer,
                    judge: userStats.judge,
                    admin: userStats.admin,
                    verifiedLawyers,
                    pendingLawyers
                },
                cases: {
                    total: caseStats.filed + caseStats.hearing + caseStats.disposed + caseStats.closed,
                    filed: caseStats.filed,
                    hearing: caseStats.hearing,
                    disposed: caseStats.disposed,
                    closed: caseStats.closed
                },
                storage: {
                    totalDocuments: parseInt(filesResult.rows[0].file_count)
                }
            }
        });
    } catch (err) {
        console.error('Get System Stats Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch system statistics'
        });
    }
};

/**
 * GET ALL USERS
 * Returns list of all registered users with filtering options
 */
const getAllUsers = async (req, res) => {
    try {
        const { role, verified, search } = req.query;
        
        let query = `
            SELECT 
                u.id,
                u.email,
                u.full_name,
                u.phone,
                u.role,
                u.is_verified,
                u.created_at,
                ls.bar_council_id
            FROM users u
            LEFT JOIN lawyer_stats ls ON u.id = ls.user_id
            WHERE 1=1
        `;
        
        const params = [];
        let paramCount = 1;
        
        // Filter by role
        if (role) {
            query += ` AND u.role = $${paramCount}`;
            params.push(role.toUpperCase());
            paramCount++;
        }
        
        // Filter by verification status
        if (verified !== undefined) {
            query += ` AND u.is_verified = $${paramCount}`;
            params.push(verified === 'true');
            paramCount++;
        }
        
        // Search by name or email
        if (search) {
            query += ` AND (u.full_name ILIKE $${paramCount} OR u.email ILIKE $${paramCount})`;
            params.push(`%${search}%`);
            paramCount++;
        }
        
        query += ` ORDER BY u.created_at DESC`;
        
        const result = await db.query(query, params);
        
        res.json({
            success: true,
            users: result.rows,
            count: result.rows.length
        });
    } catch (err) {
        console.error('Get All Users Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch users'
        });
    }
};

/**
 * TOGGLE USER STATUS
 * Activate or deactivate a user account
 */
toggleUserStatus = async (req, res) => {
    const { userId } = req.params;
    const { is_verified, is_active } = req.body;

    // Accept either is_verified or is_active from frontend
    const newStatus = is_verified !== undefined ? is_verified : is_active;

    if (newStatus === undefined) {
        return res.status(400).json({
            success: false,
            message: 'Status value is required (is_verified or is_active)'
        });
    }

    try {
        // Get user details for audit log - include employee_id for judges
        const userResult = await db.query(
            'SELECT email, full_name, role, employee_id FROM users WHERE id = $1',
            [userId]
        );

        if (userResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const user = userResult.rows[0];

        // Update user status
        await db.query(
            'UPDATE users SET is_verified = $1, updated_at = NOW() WHERE id = $2',
            [newStatus, userId]
        );

        // Create audit log with role-aware details
        const auditDetails = {
            target_user: user.email,
            target_role: user.role,
            new_status: newStatus
        };

        // Only include employee_id if it exists (for judges)
        if (user.employee_id) {
            auditDetails.employee_id = user.employee_id;
        }

        await createAuditLog({
            user_id: req.user.id,
            action: newStatus ? 'USER_ACTIVATED' : 'USER_DEACTIVATED',
            entity_type: 'user',
            entity_id: parseInt(userId),
            ip_address: req.ip,
            user_agent: req.headers['user-agent'],
            details: auditDetails
        });

        res.json({
            success: true,
            message: `User ${newStatus ? 'activated' : 'deactivated'} successfully`
        });
    } catch (err) {
        console.error('Toggle User Status Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to update user status'
        });
    }
}

/**
 * GET PENDING LAWYER VERIFICATIONS
 * Returns list of lawyers awaiting verification
 */
const getPendingLawyers = async (req, res) => {
    try {
        const result = await db.query(`
            SELECT 
                u.id,
                u.email,
                u.full_name,
                u.phone,
                u.created_at,
                ls.bar_council_id,
                ls.total_cases,
                ls.wins,
                ls.losses
            FROM users u
            LEFT JOIN lawyer_stats ls ON u.id = ls.user_id
            WHERE u.role = 'LAWYER' AND u.is_verified = FALSE
            ORDER BY u.created_at ASC
        `);
        
        res.json({
            success: true,
            pending_lawyers: result.rows,
            count: result.rows.length
        });
    } catch (err) {
        console.error('Get Pending Lawyers Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch pending lawyers'
        });
    }
};

/**
 * VERIFY LAWYER
 * Approve or reject lawyer registration
 */
const verifyLawyer = async (req, res) => {
    const { lawyerId } = req.params;
    const { approved, rejection_reason } = req.body;
    
    try {
        // Get lawyer details
        const lawyerResult = await db.query(
            'SELECT email, full_name FROM users WHERE id = $1 AND role = $2',
            [lawyerId, 'LAWYER']
        );
        
        if (lawyerResult.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Lawyer not found'
            });
        }
        
        const lawyer = lawyerResult.rows[0];
        
        if (approved) {
            // Approve lawyer
            await db.query(
                'UPDATE users SET is_verified = TRUE, updated_at = NOW() WHERE id = $1',
                [lawyerId]
            );
            
            // Create audit log
            await createAuditLog({
                user_id: req.user.id,
                action: 'LAWYER_VERIFIED',
                entity_type: 'user',
                entity_id: parseInt(lawyerId),
                ip_address: req.ip,
                user_agent: req.headers['user-agent'],
                details: {
                    lawyer_email: lawyer.email,
                    lawyer_name: lawyer.full_name
                }
            });
            
            res.json({
                success: true,
                message: 'Lawyer verified successfully'
            });
        } else {
            // Reject lawyer - delete account
            await db.query('DELETE FROM users WHERE id = $1', [lawyerId]);
            
            // Create audit log
            await createAuditLog({
                user_id: req.user.id,
                action: 'LAWYER_REJECTED',
                entity_type: 'user',
                entity_id: parseInt(lawyerId),
                ip_address: req.ip,
                user_agent: req.headers['user-agent'],
                details: {
                    lawyer_email: lawyer.email,
                    lawyer_name: lawyer.full_name,
                    rejection_reason: rejection_reason || 'Not specified'
                }
            });
            
            res.json({
                success: true,
                message: 'Lawyer application rejected'
            });
        }
    } catch (err) {
        console.error('Verify Lawyer Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to process lawyer verification'
        });
    }
};

/**
 * GET AUDIT LOGS
 * Returns system activity logs with filtering
 */
const getAuditLogs = async (req, res) => {
    try {
        const { action, user_id, limit = 100, offset = 0 } = req.query;
        
        let query = `
            SELECT 
                al.id,
                al.action,
                al.entity_type,
                al.entity_id,
                al.ip_address,
                al.details,
                al.created_at,
                u.email as user_email,
                u.full_name as user_name,
                u.role as user_role
            FROM audit_logs al
            LEFT JOIN users u ON al.user_id = u.id
            WHERE 1=1
        `;
        
        const params = [];
        let paramCount = 1;
        
        // Filter by action
        if (action) {
            query += ` AND al.action = $${paramCount}`;
            params.push(action);
            paramCount++;
        }
        
        // Filter by user
        if (user_id) {
            query += ` AND al.user_id = $${paramCount}`;
            params.push(parseInt(user_id));
            paramCount++;
        }
        
        query += ` ORDER BY al.created_at DESC LIMIT $${paramCount} OFFSET $${paramCount + 1}`;
        params.push(parseInt(limit), parseInt(offset));
        
        const result = await db.query(query, params);
        
        // Get total count for pagination
        let countQuery = 'SELECT COUNT(*) as count FROM audit_logs WHERE 1=1';
        const countParams = [];
        let countParamCount = 1;
        
        if (action) {
            countQuery += ` AND action = $${countParamCount}`;
            countParams.push(action);
            countParamCount++;
        }
        
        if (user_id) {
            countQuery += ` AND user_id = $${countParamCount}`;
            countParams.push(parseInt(user_id));
        }
        
        const countResult = await db.query(countQuery, countParams);
        
        res.json({
            success: true,
            logs: result.rows,
            total: parseInt(countResult.rows[0].count),
            limit: parseInt(limit),
            offset: parseInt(offset)
        });
    } catch (err) {
        console.error('Get Audit Logs Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch audit logs'
        });
    }
};

/**
 * HELPER: Create audit log entry
 */
const createAuditLog = async (logData) => {
    const { user_id, action, entity_type, entity_id, ip_address, user_agent, details } = logData;
    
    try {
        await db.query(
            `INSERT INTO audit_logs (user_id, action, entity_type, entity_id, ip_address, user_agent, details)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [user_id, action, entity_type, entity_id, ip_address, user_agent, JSON.stringify(details)]
        );
    } catch (err) {
        console.error('Create Audit Log Error:', err);
        // Don't throw error - audit log failure shouldn't break main operation
    }
};

/**
 * CREATE JUDGE
 * Admin creates a new judge account
 */
const createJudge = async (req, res) => {
    const { full_name, email, employee_id, court_hall_number, password } = req.body;
    
    try {
        // Validation
        if (!full_name || !email || !employee_id || !password) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });
        }
        
        // Password strength validation (min 8 characters)
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters long'
            });
        }
        
        // Check if email already exists
        const existingUser = await db.query(
            'SELECT id FROM users WHERE email = $1',
            [email]
        );
        
        if (existingUser.rows.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Email already registered'
            });
        }
        
        // Hash password
        const bcrypt = require('bcryptjs');
        const password_hash = await bcrypt.hash(password, 10);
        
        // Insert new judge
        const result = await db.query(
            `INSERT INTO users (email, password_hash, role, full_name, is_verified, employee_id, court_hall_number)
             VALUES ($1, $2, 'JUDGE', $3, TRUE, $4, $5)
             RETURNING id, email, full_name, role`,
            [email, password_hash, full_name, employee_id, court_hall_number]
        );
        
        const newJudge = result.rows[0];
        
        // Create audit log
        await createAuditLog({
            user_id: req.user.id,
            action: 'JUDGE_CREATED',
            entity_type: 'user',
            entity_id: newJudge.id,
            ip_address: req.ip,
            user_agent: req.headers['user-agent'],
            details: {
                judge_name: full_name,
                judge_email: email,
                employee_id: employee_id,
                court_hall_number: court_hall_number,
                created_by_admin: req.user.id
            }
        });
        
        res.status(201).json({
            success: true,
            message: 'Judge account created successfully',
            judge: {
                id: newJudge.id,
                email: newJudge.email,
                full_name: newJudge.full_name,
                role: newJudge.role
            }
        });
    } catch (err) {
        console.error('Create Judge Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to create judge account'
        });
    }
};

/**
 * GET SINGLE USER BY ID
 * Returns full user details including role-specific fields
 */
const getUserById = async (req, res) => {
    const { userId } = req.params;

    try {
        const result = await db.query(
            `SELECT
                u.id,
                u.email,
                u.full_name,
                u.phone,
                u.address,
                u.role,
                u.is_verified,
                u.employee_id,
                u.court_hall_number,
                u.linked_lawyer_id,
                u.created_at,
                u.updated_at,
                ls.bar_council_id,
                ls.total_cases,
                ls.wins,
                ls.losses,
                ls.win_rate
            FROM users u
            LEFT JOIN lawyer_stats ls ON u.id = ls.user_id
            WHERE u.id = $1`,
            [userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        res.json({ success: true, user: result.rows[0] });
    } catch (err) {
        console.error('Get User By ID Error:', err);
        res.status(500).json({ success: false, message: 'Failed to fetch user details' });
    }
};

module.exports = {
    getSystemStats,
    getAllUsers,
    getUserById,
    toggleUserStatus,
    getPendingLawyers,
    verifyLawyer,
    getAuditLogs,
    createAuditLog,
    createJudge
};
