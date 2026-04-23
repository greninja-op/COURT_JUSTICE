import easyocr
import io
from PIL import Image
import numpy as np
from typing import Dict, Any

class OCRService:
    def __init__(self):
        # Initialize EasyOCR reader (lazy loading)
        self.reader = None
    
    def _get_reader(self):
        if self.reader is None:
            # Load EasyOCR reader (English by default)
            self.reader = easyocr.Reader(['en'], gpu=False)
        return self.reader
    
    async def extract_text(self, file_bytes: bytes, filename: str = None) -> Dict[str, Any]:
        """Extract text from document using EasyOCR"""
        try:
            # Convert bytes to PIL Image
            image = Image.open(io.BytesIO(file_bytes))
            
            # Convert to numpy array
            image_np = np.array(image)
            
            # Get OCR reader
            reader = self._get_reader()
            
            # Perform OCR
            results = reader.readtext(image_np)
            
            # Extract text from results
            extracted_text = "\n".join([result[1] for result in results])
            
            # Calculate confidence
            if results:
                avg_confidence = sum(result[2] for result in results) / len(results)
            else:
                avg_confidence = 0.0
            
            return {
                "text": extracted_text,
                "confidence": avg_confidence,
                "words": len(extracted_text.split()) if extracted_text else 0,
                "language": "en"
            }
        except Exception as e:
            raise Exception(f"OCR processing failed: {str(e)}")
