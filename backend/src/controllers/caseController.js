// backend/controllers/caseController.js (Phase 4)
const db = require('../config/database');
const { minioClient, bucketName } = require('../config/minio-phase4');
const crypto = require('crypto');

// 1. FILE A NEW CASE (Phase 4 spec)
const fileCase = async (req, res) => {
    // req.file is the PDF, req.body has the text data
    const { respondent_name, title, user_id } = req.body; // user_id comes from the frontend logic or token
    const file = req.file;

    if (!file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }

    try {
        // A. Generate Security Hash (Fingerprint)
        // We hash the file buffer to prove it hasn't been tampered with
        const fileHash = crypto.createHash('sha256').update(file.buffer).digest('hex');

        // B. Upload to MinIO
        const fileName = `${Date.now()}-${file.originalname}`; // Unique name
        
        await minioClient.putObject(bucketName, fileName, file.buffer, {
            'Content-Type': 'application/pdf'
        });

        // C. Generate Case Number (Simple Logic: KL-HC-Year-Timestamp)
        const year = new Date().getFullYear();
        const cnrNumber = `KL-HC-${year}-${Date.now().toString().slice(-6)}`;

        // D. Save to Database (Postgres)
        const newCase = await db.query(
            `INSERT INTO cases (cnr_number, petitioner_id, respondent_name, petitioner_name, status) 
             VALUES ($1, $2, $3, $4, 'FILED') RETURNING id`,
            [cnrNumber, user_id, respondent_name, title || 'Untitled Case']
        );

        const caseId = newCase.rows[0].id;

        // E. Save Evidence Link (The Map)
        // We store the LINK to the file, not the file itself
        await db.query(
            `INSERT INTO evidence (case_id, file_name, minio_path, file_hash, file_size, uploaded_by) 
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [caseId, file.originalname, fileName, fileHash, file.size, user_id]
        );

        res.status(201).json({ 
            message: 'Case Filed Successfully!', 
            cnr: cnrNumber,
            caseId: caseId
        });

    } catch (err) {
        console.error('File Case Error:', err);
        res.status(500).json({ message: 'Filing Failed: ' + err.message });
    }
};

// 2. GET ALL CASES
const getAllCases = async (req, res) => {
    try {
        const result = await db.query(
            'SELECT * FROM cases ORDER BY filing_date DESC'
        );
        res.json({ cases: result.rows });
    } catch (err) {
        console.error('Get Cases Error:', err);
        res.status(500).json({ message: 'Failed to fetch cases' });
    }
};

// 3. GET SINGLE CASE
const getCaseById = async (req, res) => {
    const { id } = req.params;
    
    try {
        const caseResult = await db.query(
            'SELECT * FROM cases WHERE id = $1',
            [id]
        );
        
        if (caseResult.rows.length === 0) {
            return res.status(404).json({ message: 'Case not found' });
        }
        
        // Get evidence for this case
        const evidenceResult = await db.query(
            'SELECT * FROM evidence WHERE case_id = $1',
            [id]
        );
        
        res.json({
            case: caseResult.rows[0],
            evidence: evidenceResult.rows
        });
    } catch (err) {
        console.error('Get Case Error:', err);
        res.status(500).json({ message: 'Failed to fetch case' });
    }
};

// 4. UPDATE CASE STATUS
const updateCaseStatus = async (req, res) => {
    const { id } = req.params;
    const { status, outcome, judge_notes } = req.body;
    
    try {
        const result = await db.query(
            `UPDATE cases 
             SET status = COALESCE($1, status),
                 outcome = COALESCE($2, outcome),
                 judge_notes = COALESCE($3, judge_notes)
             WHERE id = $4
             RETURNING *`,
            [status, outcome, judge_notes, id]
        );
        
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Case not found' });
        }
        
        res.json({
            message: 'Case updated successfully',
            case: result.rows[0]
        });
    } catch (err) {
        console.error('Update Case Error:', err);
        res.status(500).json({ message: 'Failed to update case' });
    }
};

// 5. UPLOAD ADDITIONAL EVIDENCE
const uploadEvidence = async (req, res) => {
    const { case_id, user_id } = req.body;
    const file = req.file;
    
    if (!file) {
        return res.status(400).json({ message: 'No file uploaded.' });
    }
    
    try {
        // Generate hash
        const fileHash = crypto.createHash('sha256').update(file.buffer).digest('hex');
        
        // Upload to MinIO
        const fileName = `${Date.now()}-${file.originalname}`;
        await minioClient.putObject(bucketName, fileName, file.buffer, {
            'Content-Type': file.mimetype
        });
        
        // Save to database
        await db.query(
            `INSERT INTO evidence (case_id, file_name, minio_path, file_hash, file_size, uploaded_by) 
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [case_id, file.originalname, fileName, fileHash, file.size, user_id]
        );
        
        res.status(201).json({
            message: 'Evidence uploaded successfully',
            fileName: file.originalname
        });
    } catch (err) {
        console.error('Upload Evidence Error:', err);
        res.status(500).json({ message: 'Upload failed: ' + err.message });
    }
};

// 6. GET USER'S CASES (For "My Cases" Table)
const getUserCases = async (req, res) => {
    const userId = req.user.id; // From JWT token via authenticate middleware
    
    try {
        const result = await db.query(
            `SELECT 
                c.id,
                c.cnr_number,
                c.case_type,
                c.petitioner_name,
                c.respondent_name,
                c.status,
                c.filing_date,
                c.outcome,
                c.is_urgent,
                (SELECT hearing_date FROM hearings WHERE case_id = c.id AND hearing_date >= CURRENT_DATE ORDER BY hearing_date ASC LIMIT 1) as next_hearing
            FROM cases c
            WHERE c.petitioner_id = $1
            ORDER BY c.filing_date DESC`,
            [userId]
        );
        
        res.json({ 
            success: true,
            cases: result.rows 
        });
    } catch (err) {
        console.error('Get User Cases Error:', err);
        res.status(500).json({ 
            success: false,
            message: 'Failed to fetch cases' 
        });
    }
};

// 7. GET CASE DETAILS (For View Modal)
const getCaseDetails = async (req, res) => {
    const { caseId } = req.params;
    const userId = req.user.id; // From JWT token
    
    try {
        // Fetch case with security check (user can only see their own cases)
        const caseResult = await db.query(
            `SELECT 
                c.id,
                c.cnr_number,
                c.case_type,
                c.petitioner_name,
                c.respondent_name,
                c.status,
                c.filing_date,
                c.outcome,
                c.case_description,
                c.is_urgent,
                c.judge_notes,
                u_lawyer.full_name as lawyer_name,
                u_judge.full_name as judge_name
            FROM cases c
            LEFT JOIN users u_lawyer ON c.lawyer_id = u_lawyer.id
            LEFT JOIN users u_judge ON c.judge_id = u_judge.id
            WHERE c.id = $1 AND c.petitioner_id = $2`,
            [caseId, userId]
        );
        
        if (caseResult.rows.length === 0) {
            return res.status(404).json({ 
                success: false,
                message: 'Case not found or access denied' 
            });
        }
        
        const caseData = caseResult.rows[0];
        
        // Fetch next hearing
        const hearingResult = await db.query(
            `SELECT hearing_date, hearing_time, notes, next_action
             FROM hearings
             WHERE case_id = $1 AND hearing_date >= CURRENT_DATE
             ORDER BY hearing_date ASC
             LIMIT 1`,
            [caseId]
        );
        
        // Fetch latest update (most recent hearing or notice)
        const updateResult = await db.query(
            `SELECT 
                'hearing' as type,
                notes as content,
                hearing_date as date
             FROM hearings
             WHERE case_id = $1
             ORDER BY hearing_date DESC
             LIMIT 1`,
            [caseId]
        );
        
        // Fetch evidence/documents count
        const evidenceResult = await db.query(
            `SELECT COUNT(*) as document_count
             FROM evidence
             WHERE case_id = $1`,
            [caseId]
        );
        
        res.json({
            success: true,
            case: {
                ...caseData,
                next_hearing: hearingResult.rows[0] || null,
                latest_update: updateResult.rows[0] || {
                    type: 'filing',
                    content: 'Case filed successfully',
                    date: caseData.filing_date
                },
                document_count: parseInt(evidenceResult.rows[0].document_count)
            }
        });
    } catch (err) {
        console.error('Get Case Details Error:', err);
        res.status(500).json({ 
            success: false,
            message: 'Failed to fetch case details' 
        });
    }
};

// 8. FILE NEW CASE (For Lawyers)
const fileLawyerCase = async (req, res) => {
    const lawyerId = req.user.id; // From JWT token
    const { 
        client_name,
        respondent_name, 
        case_type, 
        petition_text,
        urgency 
    } = req.body;
    
    const file = req.file; // Vakalathnama PDF
    
    try {
        // Validate required fields
        if (!client_name || !respondent_name || !case_type || !petition_text) {
            return res.status(400).json({ 
                success: false,
                message: 'Missing required fields' 
            });
        }

        if (!file) {
            return res.status(400).json({ 
                success: false,
                message: 'Vakalathnama PDF is required' 
            });
        }

        // Generate Security Hash
        const fileHash = crypto.createHash('sha256').update(file.buffer).digest('hex');

        // Generate CNR Number (KL-HC-Year-NNNNNN)
        const year = new Date().getFullYear();
        const timestamp = Date.now().toString().slice(-6);
        const cnrNumber = `KL-HC-${year}-${timestamp}`;

        // Upload file to MinIO
        const fileName = `${cnrNumber}-vakalathnama.pdf`;
        await minioClient.putObject(bucketName, fileName, file.buffer, {
            'Content-Type': 'application/pdf'
        });

        // Create case in database
        const caseResult = await db.query(
            `INSERT INTO cases (
                cnr_number, 
                petitioner_name, 
                respondent_name, 
                case_type, 
                case_description,
                lawyer_id,
                status,
                is_urgent,
                filing_date
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, CURRENT_DATE) 
            RETURNING id, cnr_number`,
            [
                cnrNumber,
                client_name,
                respondent_name,
                case_type,
                petition_text,
                lawyerId,
                'FILED',
                urgency === 'Urgent'
            ]
        );

        const caseId = caseResult.rows[0].id;

        // Save Vakalathnama as evidence
        await db.query(
            `INSERT INTO evidence (
                case_id, 
                file_name, 
                minio_path, 
                file_hash, 
                file_size, 
                uploaded_by
            ) VALUES ($1, $2, $3, $4, $5, $6)`,
            [
                caseId,
                'Vakalathnama.pdf',
                fileName,
                fileHash,
                file.size,
                lawyerId
            ]
        );

        res.status(201).json({
            success: true,
            message: 'Case filed successfully',
            case: {
                id: caseId,
                cnr_number: caseResult.rows[0].cnr_number,
                diary_number: `2026/${String(Math.floor(Math.random() * 1000) + 1).padStart(3, '0')}`
            }
        });

    } catch (err) {
        console.error('File Lawyer Case Error:', err);
        res.status(500).json({ 
            success: false,
            message: 'Failed to file case: ' + err.message 
        });
    }
};

module.exports = { 
    fileCase, 
    getAllCases, 
    getCaseById, 
    updateCaseStatus,
    uploadEvidence,
    getUserCases,
    getCaseDetails,
    fileLawyerCase
};
