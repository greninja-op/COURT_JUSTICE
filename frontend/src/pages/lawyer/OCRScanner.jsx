import { useState } from 'react'
import {
  Box, Typography, Paper, Button, Grid, Alert, CircularProgress,
  Card, CardContent, TextField, Divider, Chip
} from '@mui/material'
import {
  CloudUpload as UploadIcon,
  ContentCopy as CopyIcon,
  Download as DownloadIcon,
  Scanner as ScannerIcon
} from '@mui/icons-material'
import api from '../../api/axios'

export default function OCRScanner() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [extractedText, setExtractedText] = useState('')
  const [error, setError] = useState('')
  const [metadata, setMetadata] = useState(null)

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']
    if (!validTypes.includes(file.type)) {
      setError('Please upload a valid image (JPG, PNG) or PDF file')
      return
    }

    setSelectedFile(file)
    setError('')
    setExtractedText('')
    setMetadata(null)

    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result)
      }
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  const handleScan = async () => {
    if (!selectedFile) return

    setLoading(true)
    setError('')

    const formData = new FormData()
    formData.append('document', selectedFile)

    try {
      const response = await api.post('/ai/ocr-scan', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setExtractedText(response.data.text)
      setMetadata(response.data.metadata)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to scan document')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(extractedText)
    alert('Text copied to clipboard!')
  }

  const handleDownload = () => {
    const blob = new Blob([extractedText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `extracted_text_${Date.now()}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        <ScannerIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
        OCR Document Scanner
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Convert physical documents and images into digital text for evidence submission
      </Typography>

      <Grid container spacing={3}>
        {/* Upload Section */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Upload Document
            </Typography>
            
            <Box
              sx={{
                border: '2px dashed',
                borderColor: 'primary.main',
                borderRadius: 2,
                p: 4,
                textAlign: 'center',
                bgcolor: 'grey.50',
                cursor: 'pointer',
                '&:hover': { bgcolor: 'grey.100' }
              }}
              onClick={() => document.getElementById('file-input').click()}
            >
              <input
                id="file-input"
                type="file"
                accept="image/*,.pdf"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
              <Typography variant="body1" gutterBottom>
                Click to upload or drag and drop
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Supports: JPG, PNG, PDF (Max 10MB)
              </Typography>
            </Box>

            {selectedFile && (
              <Card sx={{ mt: 2 }}>
                <CardContent>
                  <Typography variant="subtitle2" gutterBottom>
                    Selected File:
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)
                  </Typography>
                  
                  {preview && (
                    <Box sx={{ mt: 2 }}>
                      <img
                        src={preview}
                        alt="Preview"
                        style={{ width: '100%', maxHeight: 300, objectFit: 'contain' }}
                      />
                    </Box>
                  )}
                </CardContent>
              </Card>
            )}

            {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleScan}
              disabled={!selectedFile || loading}
              sx={{ mt: 2 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Scan Document'}
            </Button>
          </Paper>
        </Grid>

        {/* Results Section */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, minHeight: 400 }}>
            <Typography variant="h6" gutterBottom>
              Extracted Text
            </Typography>
            
            {metadata && (
              <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip label={`Language: ${metadata.language || 'English'}`} size="small" />
                <Chip label={`Confidence: ${metadata.confidence || 'N/A'}%`} size="small" color="success" />
                <Chip label={`Words: ${metadata.word_count || 0}`} size="small" />
              </Box>
            )}

            <Divider sx={{ mb: 2 }} />

            {extractedText ? (
              <>
                <TextField
                  fullWidth
                  multiline
                  rows={12}
                  value={extractedText}
                  onChange={(e) => setExtractedText(e.target.value)}
                  variant="outlined"
                  sx={{ mb: 2 }}
                />
                
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="outlined"
                    startIcon={<CopyIcon />}
                    onClick={handleCopy}
                  >
                    Copy
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={handleDownload}
                  >
                    Download
                  </Button>
                </Box>
              </>
            ) : (
              <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
                <ScannerIcon sx={{ fontSize: 64, opacity: 0.3, mb: 2 }} />
                <Typography variant="body2">
                  Upload and scan a document to see extracted text here
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Alert severity="info" sx={{ mt: 3 }}>
        <Typography variant="body2">
          💡 <strong>Pro Tip:</strong> For best results, ensure documents are well-lit, in focus, and text is clearly visible.
          The AI supports multiple Indian languages including Hindi, Tamil, Telugu, and more.
        </Typography>
      </Alert>
    </Box>
  )
}
