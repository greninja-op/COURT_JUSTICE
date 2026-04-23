const express = require('express');
const router = express.Router();
const axios = require('axios');
const multer = require('multer');
const FormData = require('form-data');
const { authenticate } = require('../middleware/auth');
const fs = require('fs');
const readline = require('readline');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Python AI service URL (will be configured in environment)
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:5000';

// Load IPC dataset once at startup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
let ipcData = [];

async function loadIPC() {
  try {
    const filePath = require('path').resolve(__dirname, '../ipc_data_expanded.jsonl');
    if (!fs.existsSync(filePath)) {
      console.log('ℹ️ IPC dataset not found, skipping load');
      return;
    }
    const fileStream = fs.createReadStream(filePath);
    const rl = readline.createInterface({ input: fileStream });
    for await (const line of rl) {
      try {
        const parsed = JSON.parse(line);
        const user = parsed.messages.find(m => m.role === 'user')?.content || '';
        const assistant = parsed.messages.find(m => m.role === 'assistant')?.content || '';
        if (user && assistant) ipcData.push({ question: user, answer: assistant });
      } catch (e) {}
    }
    console.log(`✅ Loaded ${ipcData.length} IPC records`);
  } catch (e) {
    console.log('ℹ️ IPC dataset load skipped:', e.message);
  }
}
loadIPC();

function searchIPC(query) {
  const keywords = query.toLowerCase().split(' ').filter(w => w.length > 2);
  return ipcData
    .map(entry => {
      const text = (entry.question + ' ' + entry.answer).toLowerCase();
      let score = 0;
      keywords.forEach(kw => { if (text.includes(kw)) score++; });
      return { ...entry, score };
    })
    .filter(e => e.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}

// Legal Assistant Chatbot
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const relevant = searchIPC(message);
    let context = '';
    if (relevant.length > 0) {
      context = 'Relevant IPC entries:\n\n';
      relevant.forEach((r, i) => {
        context += `Entry ${i+1}:\nQ: ${r.question}\nA: ${r.answer}\n\n`;
      });
    }

    const prompt = `You are an expert legal assistant specializing in the Indian Penal Code (IPC).
${context}
Answer this question accurately: "${message}"
Always cite exact IPC section numbers. Mention if offense is bailable/non-bailable. Advise consulting a licensed advocate.`;

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite-preview-06-17' });
    const result = await model.generateContent(prompt);
    const response = result.response.text();

    res.json({ response, message: response });
  } catch (error) {
    console.error('AI Chat Error:', error.message);
    res.status(500).json({ error: 'AI service unavailable', details: error.message });
  }
});

// OCR Document Scanner
router.post('/ocr-scan', authenticate, upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const mockResponse = {
      success: true,
      text: "This is a mock OCR response. The document has been successfully processed.\n\nDocument Type: Legal Document\nDate: " + new Date().toLocaleDateString() + "\n\nExtracted text would appear here once the Python AI service with EasyOCR is deployed.",
      confidence: 0.95,
      words: 42,
      language: "en"
    };

    res.json(mockResponse);
  } catch (error) {
    console.error('OCR Error:', error.message);
    res.status(500).json({
      error: 'Failed to process document',
      details: error.message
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
      timeout: 60000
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
      timeout: 60000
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

    const hearingsResult = await pool.query(
      'SELECT * FROM hearings WHERE case_id = $1 ORDER BY hearing_date',
      [case_id]
    );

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
      timeout: 60000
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