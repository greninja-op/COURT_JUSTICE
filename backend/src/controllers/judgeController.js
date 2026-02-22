// backend/controllers/judgeController.js
const db = require('../config/database');

/**
 * GET JUDGE DASHBOARD STATS
 * Provides analytics for judge dashboard cards
 * Returns: pendingCount, todaysHearings, activeCaseload, disposedYearly
 */
const getJudgeStats = async (req, res) => {
    try {
        // 1. Pending Count - Cases with status FILED
        const pendingResult = await db.query(
            `SELECT COUNT(*) as count
             FROM cases
             WHERE status = 'FILED'`
        );
        
        // 2. Today's Hearings - Cases with hearing scheduled today
        const todaysHearingsResult = await db.query(
            `SELECT COUNT(DISTINCT c.id) as count
             FROM cases c
             INNER JOIN hearings h ON c.id = h.case_id
             WHERE h.hearing_date = CURRENT_DATE
               AND h.status = 'SCHEDULED'`
        );
        
        // 3. Active Caseload - Cases currently in HEARING status
        const activeCaseloadResult = await db.query(
            `SELECT COUNT(*) as count
             FROM cases
             WHERE status = 'HEARING'`
        );
        
        // 4. Disposed Yearly - Cases closed within current calendar year
        const disposedYearlyResult = await db.query(
            `SELECT COUNT(*) as count
             FROM cases
             WHERE status IN ('DISPOSED', 'CLOSED')
               AND EXTRACT(YEAR FROM updated_at) = EXTRACT(YEAR FROM CURRENT_DATE)`
        );
        
        res.json({
            success: true,
            stats: {
                pendingCount: parseInt(pendingResult.rows[0].count),
                todaysHearings: parseInt(todaysHearingsResult.rows[0].count),
                activeCaseload: parseInt(activeCaseloadResult.rows[0].count),
                disposedYearly: parseInt(disposedYearlyResult.rows[0].count)
            }
        });
    } catch (err) {
        console.error('Get Judge Stats Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch judge statistics'
        });
    }
};

/**
 * GET PENDING CASES QUEUE
 * Fetches all cases with status 'FILED' (pending review by judge)
 * Joins with users table to show filer's name
 * Includes MinIO document path for petition
 */
const getPendingCases = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT 
                c.id,
                c.cnr_number,
                c.petitioner_name,
                c.respondent_name,
                c.case_type,
                c.case_description,
                c.filing_date,
                c.is_urgent,
                u.full_name as filer_name,
                u.email as filer_email,
                e.file_name as petition_file,
                e.minio_path as petition_path
            FROM cases c
            LEFT JOIN users u ON c.petitioner_id = u.id
            LEFT JOIN evidence e ON c.id = e.case_id
            WHERE c.status = 'FILED'
            ORDER BY c.is_urgent DESC, c.filing_date ASC`
        );
        
        res.json({
            success: true,
            cases: result.rows
        });
    } catch (err) {
        console.error('Get Pending Cases Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch pending cases'
        });
    }
};

/**
 * HELPER: Get next sequential diary number
 * Uses counters table to ensure unique sequential numbering
 * Format: YYYY/NNN (e.g., 2026/001, 2026/002)
 */
const getNextDiaryNumber = async (client) => {
    const year = new Date().getFullYear();
    
    // Use PostgreSQL's row-level locking to prevent race conditions
    const result = await client.query(
        `INSERT INTO counters (counter_name, year, current_value)
         VALUES ('diary_number', $1, 1)
         ON CONFLICT (counter_name, year)
         DO UPDATE SET 
            current_value = counters.current_value + 1,
            updated_at = NOW()
         RETURNING current_value`,
        [year]
    );
    
    const sequenceNumber = result.rows[0].current_value;
    const diaryNumber = `${year}/${String(sequenceNumber).padStart(3, '0')}`;
    
    return diaryNumber;
};

/**
 * HELPER: Find next available hearing date
 * Ensures no more than 10 hearings per day
 * Skips weekends (Saturday and Sunday)
 */
const findNextAvailableHearingDate = async (client, startDaysFromNow = 30) => {
    let daysToAdd = startDaysFromNow;
    const maxHearingsPerDay = 10;
    
    while (daysToAdd < 365) { // Safety limit: search up to 1 year ahead
        const candidateDate = new Date();
        candidateDate.setDate(candidateDate.getDate() + daysToAdd);
        
        // Skip weekends (0 = Sunday, 6 = Saturday)
        const dayOfWeek = candidateDate.getDay();
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            daysToAdd++;
            continue;
        }
        
        const formattedDate = candidateDate.toISOString().split('T')[0];
        
        // Check how many hearings are already scheduled for this date
        const countResult = await client.query(
            `SELECT COUNT(*) as hearing_count
             FROM hearings
             WHERE hearing_date = $1 AND status = 'SCHEDULED'`,
            [formattedDate]
        );
        
        const hearingCount = parseInt(countResult.rows[0].hearing_count);
        
        if (hearingCount < maxHearingsPerDay) {
            return formattedDate;
        }
        
        daysToAdd++;
    }
    
    // Fallback: if no slot found, return 30 days from now
    const fallbackDate = new Date();
    fallbackDate.setDate(fallbackDate.getDate() + 30);
    return fallbackDate.toISOString().split('T')[0];
};

/**
 * HELPER: Check if respondent is a registered user
 * Returns user_id if found, null otherwise
 */
const findRespondentUser = async (client, respondentName) => {
    const result = await client.query(
        `SELECT id FROM users 
         WHERE LOWER(full_name) = LOWER($1)
         LIMIT 1`,
        [respondentName.trim()]
    );
    
    return result.rows.length > 0 ? result.rows[0].id : null;
};

/**
 * MAKE CASE DECISION
 * Allows judge to accept or reject a case
 * - If Accepted: 
 *   - Update status to HEARING
 *   - Generate sequential diary_number from counters table
 *   - Find next available hearing date (max 10 per day, skip weekends)
 *   - Create notices for both filer and respondent (if registered)
 * - If Rejected: 
 *   - Update status to CLOSED
 *   - Save rejection_reason
 *   - Create rejection notice for filer
 */
const makeCaseDecision = async (req, res) => {
    const { caseId } = req.params;
    const judgeId = req.user.id; // From JWT token
    const { decision, rejection_reason } = req.body;
    
    // Start a database transaction for atomicity
    const client = await db.connect();
    
    try {
        await client.query('BEGIN');
        
        // Validate decision
        if (!decision || !['ACCEPT', 'REJECT'].includes(decision)) {
            await client.query('ROLLBACK');
            return res.status(400).json({
                success: false,
                message: 'Invalid decision. Must be ACCEPT or REJECT'
            });
        }
        
        // If rejecting, ensure rejection_reason is provided
        if (decision === 'REJECT' && !rejection_reason) {
            await client.query('ROLLBACK');
            return res.status(400).json({
                success: false,
                message: 'Rejection reason is required'
            });
        }
        
        // Fetch case details
        const caseResult = await client.query(
            `SELECT id, cnr_number, petitioner_id, petitioner_name, respondent_name, status, lawyer_id
             FROM cases
             WHERE id = $1`,
            [caseId]
        );
        
        if (caseResult.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({
                success: false,
                message: 'Case not found'
            });
        }
        
        const caseData = caseResult.rows[0];
        
        // Check if case is still pending
        if (caseData.status !== 'FILED') {
            await client.query('ROLLBACK');
            return res.status(400).json({
                success: false,
                message: 'Case has already been reviewed'
            });
        }
        
        if (decision === 'ACCEPT') {
            // 1. Generate sequential diary number
            const diaryNumber = await getNextDiaryNumber(client);
            
            // 2. Find next available hearing date (smart scheduling)
            const hearingDate = await findNextAvailableHearingDate(client, 30);
            
            // 3. Update case status to HEARING and assign judge
            await client.query(
                `UPDATE cases 
                 SET status = 'HEARING',
                     judge_id = $1,
                     judge_notes = $2
                 WHERE id = $3`,
                [judgeId, `Diary Number: ${diaryNumber}`, caseId]
            );
            
            // 4. Create initial hearing entry
            await client.query(
                `INSERT INTO hearings (case_id, hearing_date, hearing_time, status, notes)
                 VALUES ($1, $2, $3, $4, $5)`,
                [caseId, hearingDate, '10:00 AM', 'SCHEDULED', 'First hearing']
            );
            
            // 5. Create notice for the FILER (Petitioner/Lawyer)
            const filerUserId = caseData.lawyer_id || caseData.petitioner_id;
            if (filerUserId) {
                await client.query(
                    `INSERT INTO notices (user_id, case_id, title, message, type, read_status)
                     VALUES ($1, $2, $3, $4, $5, $6)`,
                    [
                        filerUserId,
                        caseId,
                        'Case Admitted',
                        `Your case ${caseData.cnr_number} has been admitted. Diary Number: ${diaryNumber}. First hearing scheduled for ${hearingDate} at 10:00 AM.`,
                        'ORDER',
                        false
                    ]
                );
            }
            
            // 6. Create notice for the RESPONDENT (if registered user)
            const respondentUserId = await findRespondentUser(client, caseData.respondent_name);
            if (respondentUserId) {
                await client.query(
                    `INSERT INTO notices (user_id, case_id, title, message, type, read_status)
                     VALUES ($1, $2, $3, $4, $5, $6)`,
                    [
                        respondentUserId,
                        caseId,
                        'Case Filed Against You',
                        `A case (${caseData.cnr_number}) has been filed against you by ${caseData.petitioner_name}. Your appearance is required on ${hearingDate} at 10:00 AM. Diary Number: ${diaryNumber}.`,
                        'SUMMONS',
                        false
                    ]
                );
            }
            
            await client.query('COMMIT');
            
            res.json({
                success: true,
                message: 'Case accepted successfully',
                case: {
                    id: caseId,
                    cnr_number: caseData.cnr_number,
                    diary_number: diaryNumber,
                    hearing_date: hearingDate,
                    hearing_time: '10:00 AM',
                    status: 'HEARING',
                    notices_sent: {
                        filer: true,
                        respondent: respondentUserId !== null
                    }
                }
            });
            
        } else if (decision === 'REJECT') {
            // 1. Update case status to CLOSED
            await client.query(
                `UPDATE cases 
                 SET status = 'CLOSED',
                     outcome = 'DISMISSED',
                     judge_id = $1,
                     judge_notes = $2
                 WHERE id = $3`,
                [judgeId, `Rejected: ${rejection_reason}`, caseId]
            );
            
            // 2. Create rejection notice for the FILER
            const filerUserId = caseData.lawyer_id || caseData.petitioner_id;
            if (filerUserId) {
                await client.query(
                    `INSERT INTO notices (user_id, case_id, title, message, type, read_status)
                     VALUES ($1, $2, $3, $4, $5, $6)`,
                    [
                        filerUserId,
                        caseId,
                        'Case Rejected',
                        `Your case ${caseData.cnr_number} has been rejected. Reason: ${rejection_reason}`,
                        'ORDER',
                        false
                    ]
                );
            }
            
            await client.query('COMMIT');
            
            res.json({
                success: true,
                message: 'Case rejected successfully',
                case: {
                    id: caseId,
                    cnr_number: caseData.cnr_number,
                    status: 'CLOSED',
                    rejection_reason: rejection_reason
                }
            });
        }
        
    } catch (err) {
        await client.query('ROLLBACK');
        console.error('Make Case Decision Error:', err);
        res.status(500).json({
            success: false,
            message: 'Failed to process decision: ' + err.message
        });
    } finally {
        client.release();
    }
};

module.exports = {
    getJudgeStats,
    getPendingCases,
    makeCaseDecision
};
