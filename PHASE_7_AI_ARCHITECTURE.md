# Phase 7: AI & Automation Layer - Technical Architecture

## Overview
Integration of Qwen 2.5 (Self-Hosted) for three AI-powered features:
1. **Legal Assistant Chatbot** - Law guidance for civilians
2. **OCR Document Scanner** - Physical document digitization
3. **AI Petition Builder** - Automated legal petition generation

## Architecture Design

### System Components

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                         │
│  - Chat Interface  - OCR Upload  - Petition Builder Form    │
└────────────────┬────────────────────────────────────────────┘
                 │ HTTP/REST
┌────────────────▼────────────────────────────────────────────┐
│              Node.js Backend (Port 3000)                     │
│  - API Gateway  - Request Routing  - Response Handling      │
└────────────────┬────────────────────────────────────────────┘
                 │ HTTP (Internal Network)
┌────────────────▼────────────────────────────────────────────┐
│         Python AI Microservice (Port 5000)                   │
│  - Flask/FastAPI Server                                      │
│  - Qwen 2.5 via Ollama                                       │
│  - OCR (Tesseract/EasyOCR)                                   │
│  - PDF Generation (ReportLab)                                │
└─────────────────────────────────────────────────────────────┘
```

## Implementation Plan

### 1. Python AI Microservice Setup

**Technology Stack:**
- **Framework**: FastAPI (faster than Flask, async support)
- **LLM**: Qwen 2.5 via Ollama (local, no API costs)
- **OCR**: EasyOCR (better accuracy than Tesseract)
- **PDF**: ReportLab + Jinja2 templates
- **Server**: Uvicorn (ASGI server)

**Directory Structure:**
```
ai-service/
├── app/
│   ├── __init__.py
│   ├── main.py                 # FastAPI app
│   ├── models/
│   │   ├── qwen_client.py      # Ollama integration
│   │   └── prompts.py          # Prompt templates
│   ├── services/
│   │   ├── chatbot.py          # Legal assistant logic
│   │   ├── ocr.py              # Document scanning
│   │   └── petition_builder.py # Petition generation
│   ├── utils/
│   │   ├── pdf_generator.py    # PDF creation
│   │   └── validators.py       # Input validation
│   └── templates/
│       └── petition_template.html
├── requirements.txt
├── Dockerfile
└── .env
```

### 2. Ollama Setup for Qwen 2.5

**Installation Steps:**

```bash
# Install Ollama (Windows/Linux/Mac)
curl -fsSL https://ollama.com/install.sh | sh

# Pull Qwen 2.5 model (choose size based on RAM)
ollama pull qwen2.5:7b        # 7B parameters (8GB RAM)
# OR
ollama pull qwen2.5:14b       # 14B parameters (16GB RAM)
# OR
ollama pull qwen2.5:32b       # 32B parameters (32GB RAM)

# Test the model
ollama run qwen2.5:7b "Hello, how are you?"
```

**Ollama runs on**: `http://localhost:11434`

### 3. Python AI Service Implementation

**File: `ai-service/requirements.txt`**
```txt
fastapi==0.104.1
uvicorn[standard]==0.24.0
ollama==0.1.6
easyocr==1.7.0
Pillow==10.1.0
reportlab==4.0.7
Jinja2==3.1.2
python-multipart==0.0.6
pydantic==2.5.0
```

**File: `ai-service/app/main.py`**
```python
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

from app.services.chatbot import LegalAssistant
from app.services.ocr import OCRService
from app.services.petition_builder import PetitionBuilder

app = FastAPI(title="Court Justice AI Service", version="1.0.0")

# CORS for Node.js backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
legal_assistant = LegalAssistant()
ocr_service = OCRService()
petition_builder = PetitionBuilder()

# Request/Response Models
class ChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[dict]] = []

class ChatResponse(BaseModel):
    response: str
    sources: Optional[List[str]] = []

class PetitionRequest(BaseModel):
    petitioner_name: str
    petitioner_address: str
    respondent_name: str
    respondent_address: str
    incident_description: str
    relief_sought: str
    case_type: str

# Endpoints
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "AI Microservice"}

@app.post("/api/chat", response_model=ChatResponse)
async def legal_chat(request: ChatRequest):
    """Legal Assistant Chatbot"""
    try:
        response = await legal_assistant.get_response(
            request.message, 
            request.conversation_history
        )
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ocr")
async def scan_document(file: UploadFile = File(...)):
    """OCR Document Scanner"""
    try:
        # Read uploaded file
        contents = await file.read()
        
        # Perform OCR
        extracted_text = await ocr_service.extract_text(contents)
        
        return {
            "success": True,
            "text": extracted_text,
            "filename": file.filename
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/generate-petition")
async def generate_petition(request: PetitionRequest):
    """AI Petition Builder"""
    try:
        # Generate petition using AI
        petition_pdf = await petition_builder.generate(request.dict())
        
        return {
            "success": True,
            "pdf_base64": petition_pdf,
            "message": "Petition generated successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=5000)
```

**File: `ai-service/app/models/qwen_client.py`**
```python
import ollama
from typing import List, Dict

class QwenClient:
    def __init__(self, model_name: str = "qwen2.5:7b"):
        self.model_name = model_name
        self.client = ollama.Client()
    
    async def generate(self, prompt: str, system_prompt: str = None) -> str:
        """Generate response from Qwen model"""
        messages = []
        
        if system_prompt:
            messages.append({
                "role": "system",
                "content": system_prompt
            })
        
        messages.append({
            "role": "user",
            "content": prompt
        })
        
        response = self.client.chat(
            model=self.model_name,
            messages=messages,
            options={
                "temperature": 0.7,
                "top_p": 0.9,
                "max_tokens": 2000
            }
        )
        
        return response['message']['content']
    
    async def chat(self, messages: List[Dict]) -> str:
        """Multi-turn conversation"""
        response = self.client.chat(
            model=self.model_name,
            messages=messages
        )
        return response['message']['content']
```

**File: `ai-service/app/services/chatbot.py`**
```python
from app.models.qwen_client import QwenClient
from typing import List, Dict

class LegalAssistant:
    def __init__(self):
        self.qwen = QwenClient()
        self.system_prompt = """You are a legal assistant for the Indian judicial system. 
        Your role is to help civilians understand which laws apply to their situation.
        
        Guidelines:
        - Provide clear, simple explanations
        - Reference specific Indian laws (IPC, CrPC, CPC)
        - Suggest appropriate case types (Civil, Criminal, Family)
        - Do NOT provide legal advice or guarantee outcomes
        - Always recommend consulting a lawyer for complex cases
        
        Be helpful, accurate, and professional."""
    
    async def get_response(self, message: str, history: List[Dict]) -> Dict:
        """Get chatbot response"""
        
        # Build conversation context
        messages = [{"role": "system", "content": self.system_prompt}]
        
        # Add history
        for msg in history[-5:]:  # Last 5 messages for context
            messages.append(msg)
        
        # Add current message
        messages.append({"role": "user", "content": message})
        
        # Get response from Qwen
        response = await self.qwen.chat(messages)
        
        return {
            "response": response,
            "sources": ["Indian Penal Code", "Code of Civil Procedure"]
        }
```

**File: `ai-service/app/services/ocr.py`**
```python
import easyocr
from PIL import Image
import io
import numpy as np

class OCRService:
    def __init__(self):
        # Initialize EasyOCR with English and Hindi
        self.reader = easyocr.Reader(['en', 'hi'], gpu=False)
    
    async def extract_text(self, image_bytes: bytes) -> str:
        """Extract text from image"""
        
        # Convert bytes to PIL Image
        image = Image.open(io.BytesIO(image_bytes))
        
        # Convert to numpy array
        image_np = np.array(image)
        
        # Perform OCR
        results = self.reader.readtext(image_np)
        
        # Extract text from results
        extracted_text = "\n".join([text for (bbox, text, prob) in results])
        
        return extracted_text
```

**File: `ai-service/app/services/petition_builder.py`**
```python
from app.models.qwen_client import QwenClient
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
import io
import base64

class PetitionBuilder:
    def __init__(self):
        self.qwen = QwenClient()
    
    async def generate(self, data: dict) -> str:
        """Generate legal petition PDF"""
        
        # Step 1: Use AI to format the petition text
        petition_text = await self._generate_petition_text(data)
        
        # Step 2: Create PDF
        pdf_bytes = self._create_pdf(data, petition_text)
        
        # Step 3: Convert to base64
        pdf_base64 = base64.b64encode(pdf_bytes).decode('utf-8')
        
        return pdf_base64
    
    async def _generate_petition_text(self, data: dict) -> str:
        """Use AI to generate formal petition text"""
        
        prompt = f"""Generate a formal legal petition for an Indian court with the following details:

Petitioner: {data['petitioner_name']}
Petitioner Address: {data['petitioner_address']}
Respondent: {data['respondent_name']}
Respondent Address: {data['respondent_address']}
Case Type: {data['case_type']}

Incident Description:
{data['incident_description']}

Relief Sought:
{data['relief_sought']}

Format the petition with:
1. Title
2. Formal introduction
3. Statement of facts
4. Legal grounds
5. Prayer for relief

Use formal legal language appropriate for Indian courts."""

        petition_text = await self.qwen.generate(prompt)
        return petition_text
    
    def _create_pdf(self, data: dict, petition_text: str) -> bytes:
        """Create PDF from petition text"""
        
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=A4)
        styles = getSampleStyleSheet()
        story = []
        
        # Title
        title_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=16,
            textColor='black',
            spaceAfter=30,
            alignment=1  # Center
        )
        story.append(Paragraph("IN THE HIGH COURT OF KERALA", title_style))
        story.append(Spacer(1, 0.2*inch))
        
        # Petition content
        for paragraph in petition_text.split('\n\n'):
            if paragraph.strip():
                story.append(Paragraph(paragraph, styles['BodyText']))
                story.append(Spacer(1, 0.1*inch))
        
        # Build PDF
        doc.build(story)
        pdf_bytes = buffer.getvalue()
        buffer.close()
        
        return pdf_bytes
```

### 4. Docker Configuration

**File: `ai-service/Dockerfile`**
```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    libgl1-mesa-glx \
    libglib2.0-0 \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY app/ ./app/

# Expose port
EXPOSE 5000

# Run application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "5000"]
```

**Update: `docker-compose.yml`**
```yaml
services:
  # ... existing services ...
  
  ai-service:
    build: ./ai-service
    container_name: court-ai-service
    ports:
      - "5000:5000"
    environment:
      - OLLAMA_HOST=http://host.docker.internal:11434
    networks:
      - civiceye-network
    depends_on:
      - backend
```

### 5. Node.js Backend Integration

**File: `backend/src/routes/ai.js`**
```javascript
const express = require('express');
const router = express.Router();
const axios = require('axios');
const multer = require('multer');
const { authenticate } = require('../middleware/auth');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:5000';
const upload = multer({ storage: multer.memoryStorage() });

// Legal Assistant Chatbot
router.post('/chat', authenticate, async (req, res) => {
  try {
    const { message, conversation_history } = req.body;
    
    const response = await axios.post(`${AI_SERVICE_URL}/api/chat`, {
      message,
      conversation_history
    });
    
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// OCR Document Scanner
router.post('/ocr', authenticate, upload.single('document'), async (req, res) => {
  try {
    const formData = new FormData();
    formData.append('file', req.file.buffer, req.file.originalname);
    
    const response = await axios.post(`${AI_SERVICE_URL}/api/ocr`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// AI Petition Builder
router.post('/generate-petition', authenticate, async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/generate-petition`, req.body);
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
```

**Register route in `backend/src/server.js`:**
```javascript
app.use('/api/ai', require('./routes/ai'));
```

## Deployment Steps

### Local Development

1. **Install Ollama**:
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama pull qwen2.5:7b
```

2. **Setup Python Service**:
```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 5000
```

3. **Update Node.js Backend**:
```bash
cd backend
npm install axios form-data
```

4. **Test Integration**:
```bash
# Test AI service
curl http://localhost:5000/health

# Test through Node.js
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Authorization: Bearer YOUR_JWT" \
  -H "Content-Type: application/json" \
  -d '{"message": "What is IPC Section 420?"}'
```

### Production Deployment

1. **Docker Compose**:
```bash
docker-compose up -d
```

2. **Ollama in Docker** (optional):
```yaml
ollama:
  image: ollama/ollama:latest
  ports:
    - "11434:11434"
  volumes:
    - ollama_data:/root/.ollama
```

## Performance Considerations

- **Qwen 2.5 7B**: ~8GB RAM, ~2-5 seconds response time
- **Qwen 2.5 14B**: ~16GB RAM, ~5-10 seconds response time
- **OCR**: ~1-3 seconds per page
- **PDF Generation**: <1 second

## Cost Analysis

- **Ollama (Qwen 2.5)**: FREE (self-hosted)
- **EasyOCR**: FREE (open-source)
- **ReportLab**: FREE (open-source)
- **Total API Costs**: $0/month

## Next Steps

1. Create `ai-service` directory structure
2. Implement Python services
3. Test Ollama integration
4. Build frontend components
5. Deploy and test end-to-end

This architecture ensures zero API costs while providing powerful AI features!
