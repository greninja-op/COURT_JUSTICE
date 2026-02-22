const express = require('express');
const router = express.Router();
const axios = require('axios');
const multer = require('multer');
const FormData = require('form-data');
const { authenticate } = require('../middleware/auth');

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Python AI service URL (will be configured in environment)
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:5000';

// Legal Assistant Chatbot
router.post('/chat', authenticate, async (req, res) => {
  try {
    const { message, conversation_history } = req.body;

    const response = await axios.post(`${AI_SERVICE_URL}/api/chat`, {
      message,
      conversation_history: conversation_history || [],
      user_id: req.user.id,
      user_role: req.user.role
    }, {
      timeout: 30000 // 30 second timeout
    });

    res.json(response.data);
  } catch (error) {
    console.error('AI Chat Error:', error.message);
    res.status(500).json({ 
      error: 'AI service unavailable. Please try again later.',
      details: error.response?.data || error.message
    });
  }
});

// OCR Document Scanner
router.post('/ocr-scan', authenticate, upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    // Create form data for Python service
    const formData = new FormData();
    formData.append('document', req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype
    });
    formData.append('user_id', req.user.id);

    const response = await axios.post(`${AI_SERVICE_URL}/api/ocr-scan`, formData, {
      headers: formData.getHeaders(),
      timeout: 60000, // 60 second timeout for OCR
      maxContentLength: Infinity,
      maxBodyLength: Infinity
    });

    res.json(response.data);
  } catch (error) {
    console.error('OCR Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to process document',
      details: error.response?.data || error.message
    });
  }
});

// AI Petition Builder
router.post('/generate-petition', authenticate, async (req, res) => {
  try {
    const {
      petitioner_name,
      petitioner_address,
      respondent_name,
      respondent_address,
      case_type,
      incident_description,
      relief_sought
    } = req.body;

    // Validate required fields
    if (!petitioner_name || !respondent_name || !incident_description || !relief_sought) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const response = await axios.post(`${AI_SERVICE_URL}/api/generate-petition`, {
      petitioner_name,
      petitioner_address,
      respondent_name,
      respondent_address,
      case_type: case_type || 'CIVIL',
      incident_description,
      relief_sought,
      user_id: req.user.id
    }, {
      timeout: 60000 // 60 second timeout
    });

    res.json(response.data);
  } catch (error) {
    console.error('Petition Generation Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to generate petition',
      details: error.response?.data || error.message
    });
  }
});

// AI Template Builder (for lawyers)
router.post('/generate-template', authenticate, async (req, res) => {
  try {
    const {
      template_type,
      case_id,
      client_name,
      opposing_party,
      court_name,
      case_number,
      facts,
      legal_grounds,
      prayer
    } = req.body;

    // Validate required fields
    if (!template_type || !client_name || !opposing_party) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const response = await axios.post(`${AI_SERVICE_URL}/api/generate-template`, {
      template_type,
      case_id,
      client_name,
      opposing_party,
      court_name: court_name || 'High Court of Kerala',
      case_number,
      facts,
      legal_grounds,
      prayer,
      user_id: req.user.id,
      lawyer_id: req.user.role === 'LAWYER' ? req.user.id : null
    }, {
      timeout: 60000 // 60 second timeout
    });

    res.json(response.data);
  } catch (error) {
    console.error('Template Generation Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to generate document template',
      details: error.response?.data || error.message
    });
  }
});

// Case Summarizer (for judges)
router.post('/summarize-case', authenticate, async (req, res) => {
  try {
    const { case_id } = req.body;

    if (!case_id) {
      return res.status(400).json({ error: 'Case ID is required' });
    }

    // Fetch case details from database
    const pool = require('../config/database');
    const caseResult = await pool.query(
      `SELECT c.*, u1.full_name as petitioner_name, u2.full_name as respondent_name
       FROM cases c
       LEFT JOIN users u1 ON c.user_id = u1.id
       LEFT JOIN users u2 ON c.respondent_id = u2.id
       WHERE c.id = $1`,
      [case_id]
    );

    if (caseResult.rows.length === 0) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const caseData = caseResult.rows[0];

    // Fetch hearings
    const hearingsResult = await pool.query(
      'SELECT * FROM hearings WHERE case_id = $1 ORDER BY hearing_date',
      [case_id]
    );

    // Fetch evidence
    const evidenceResult = await pool.query(
      'SELECT * FROM evidence WHERE case_id = $1',
      [case_id]
    );

    const response = await axios.post(`${AI_SERVICE_URL}/api/summarize-case`, {
      case_data: caseData,
      hearings: hearingsResult.rows,
      evidence: evidenceResult.rows,
      judge_id: req.user.id
    }, {
      timeout: 60000 // 60 second timeout
    });

    res.json(response.data);
  } catch (error) {
    console.error('Case Summarization Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to generate case summary',
      details: error.response?.data || error.message
    });
  }
});

// Health check endpoint
router.get('/health', async (req, res) => {
  try {
    const response = await axios.get(`${AI_SERVICE_URL}/health`, {
      timeout: 5000
    });
    res.json({ 
      status: 'connected',
      ai_service: response.data 
    });
  } catch (error) {
    res.status(503).json({ 
      status: 'disconnected',
      error: 'AI service unavailable',
      ai_service_url: AI_SERVICE_URL
    });
  }
});

module.exports = router;
