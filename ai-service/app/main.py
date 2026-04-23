from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn

from app.services.ocr import OCRService

app = FastAPI(title="Court Justice AI Service", version="1.0.0")

# CORS for Node.js backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
ocr_service = OCRService()

# Request/Response Models
class ChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[dict]] = []

class ChatResponse(BaseModel):
    response: str
    sources: Optional[List[str]] = []

# Endpoints
@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "AI Microservice"}

@app.post("/api/ocr-scan")
async def scan_document(document: UploadFile = File(...)):
    """OCR Document Scanner"""
    try:
        # Read uploaded file
        contents = await document.read()
        
        # Perform OCR
        result = await ocr_service.extract_text(contents, document.filename)
        
        return {
            "success": True,
            "text": result["text"],
            "confidence": result["confidence"],
            "words": result["words"],
            "language": result["language"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
async def legal_chat(request: ChatRequest):
    """Legal Assistant Chatbot (placeholder)"""
    try:
        # Placeholder response for now
        return {
            "response": "AI chatbot service is not fully configured. Please ensure Ollama is running.",
            "sources": []
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=5000)
