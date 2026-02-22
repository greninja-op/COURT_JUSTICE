// backend/controllers/userController.js
const db = require('../config/database');
const bcrypt = require('bcryptjs');

/**
 * GET USER PROFILE
 * Fetches the authenticated user's profile information
 */
const getUserProfile = async (req, res) => {
    const userId = req.user.id; // From JWT token
    
    try {
        const result = await db.query(
            `SELECT id, email, full_name, phone, address, role, created_at
             FROM users
             WHERE id = $1`,
            [userId]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }
        
        res.json({
            success: true,
            user: result.rows[0]
        });
    } catch (err) {
        console.error('Get User Profile Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch profile'
        });
    }
};

/**
 * UPDATE USER PROFILE
 * Updates the authenticated user's profile information
 * Supports: full_name, phone, address, email, and password
 */
const updateUserProfile = async (req, res) => {
    const userId = req.user.id; // From JWT token
    const { full_name, phone, address, email, current_password, new_password } = req.body;
    
    try {
        // If updating password, verify current password first
        if (new_password) {
            if (!current_password) {
                return res.status(400).json({
                    success: false,
                    message: 'Current password is required to set a new password'
                });
            }
            
            // Verify current password
            const userResult = await db.query(
                'SELECT password_hash FROM users WHERE id = $1',
                [userId]
            );
            
            if (userResult.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'User not found'
                });
            }
            
            const isValidPassword = await bcrypt.compare(
                current_password,
                userResult.rows[0].password_hash
            );
            
            if (!isValidPassword) {
                return res.status(401).json({
                    success: false,
                    message: 'Current password is incorrect'
                });
            }
            
            // Hash new password
            const hashedPassword = await bcrypt.hash(new_password, 10);
            
            // Update password
            await db.query(
                'UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2',
                [hashedPassword, userId]
            );
        }
        
        // Build dynamic update query for profile fields
        const updates = [];
        const values = [];
        let paramCount = 1;
        
        if (full_name !== undefined) {
            updates.push(`full_name = $${paramCount}`);
            values.push(full_name);
            paramCount++;
        }
        
        if (phone !== undefined) {
            updates.push(`phone = $${paramCount}`);
            values.push(phone);
            paramCount++;
        }
        
        if (address !== undefined) {
            updates.push(`address = $${paramCount}`);
            values.push(address);
            paramCount++;
        }
        
        if (email !== undefined) {
            // Check if email is already taken by another user
            const emailCheck = await db.query(
                'SELECT id FROM users WHERE email = $1 AND id != $2',
                [email, userId]
            );
            
            if (emailCheck.rows.length > 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Email is already in use by another account'
                });
            }
            
            updates.push(`email = $${paramCount}`);
            values.push(email);
            paramCount++;
        }
        
        // If there are profile updates, execute them
        if (updates.length > 0) {
            updates.push(`updated_at = NOW()`);
            values.push(userId);
            
            const updateQuery = `
                UPDATE users 
                SET ${updates.join(', ')}
                WHERE id = $${paramCount}
                RETURNING id, email, full_name, phone, address, role, created_at
            `;
            
            const result = await db.query(updateQuery, values);
            
            res.json({
                success: true,
                message: 'Profile updated successfully',
                user: result.rows[0]
            });
        } else if (new_password) {
            // If only password was updated
            const result = await db.query(
                `SELECT id, email, full_name, phone, address, role, created_at
                 FROM users WHERE id = $1`,
                [userId]
            );
            
            res.json({
                success: true,
                message: 'Password updated successfully',
                user: result.rows[0]
            });
        } else {
            res.status(400).json({
                success: false,
                message: 'No fields to update'
            });
        }
    } catch (err) {
        console.error('Update User Profile Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to update profile'
        });
    }
};

module.exports = {
    getUserProfile,
    updateUserProfile
};
