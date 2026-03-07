import { useState, useRef } from 'react'
import { Box, Typography, IconButton, CircularProgress, Snackbar, Alert } from '@mui/material'
import {
  CloudUpload, DocumentScanner, ContentCopy, Download, Close, InsertDriveFile
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge } from './lawyerTheme'
import api from '../../api/axios'

export default function OCRScanner() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState(null)
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })
  const fileRef = useRef()

  const handleFile = (f) => {
    if (!f) return
    setFile(f)
    setResult(null)
    if (f.type.startsWith('image/')) {
      const r = new FileReader()
      r.onload = (e) => setPreview(e.target.result)
      r.readAsDataURL(f)
    } else setPreview(null)
  }

  const handleScan = async () => {
    if (!file) return
    setScanning(true)
    try {
      const fd = new FormData()
      fd.append('document', file)
      const res = await api.post('/ai/ocr-scan', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      setResult(res.data)
      setToast({ open: true, msg: 'OCR scan complete', sev: 'success' })
    } catch {
      setToast({ open: true, msg: 'Scan failed — try again', sev: 'error' })
    } finally { setScanning(false) }
  }

  const copyText = () => {
    if (result?.text) { navigator.clipboard.writeText(result.text); setToast({ open: true, msg: 'Copied to clipboard', sev: 'success' }) }
  }

  const downloadText = () => {
    if (!result?.text) return
    const blob = new Blob([result.text], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'ocr-result.txt'
    a.click()
  }

  return (
    <Box>
      <SectionHeader label="AI Toolkit" title="Document OCR Scanner" />

      {/* Upload Area */}
      <GlassCard sx={{ p: 3, mb: 2, textAlign: 'center' }} delay={0.1} hover={false}>
        <input ref={fileRef} type="file" hidden accept="image/*,.pdf" onChange={e => handleFile(e.target.files[0])} />
        <Box
          onDragOver={e => { e.preventDefault(); e.stopPropagation() }}
          onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]) }}
          onClick={() => fileRef.current?.click()}
          sx={{
            p: 5, border: `2px dashed ${C.glassB}`, borderRadius: '16px', cursor: 'pointer',
            transition: 'all 0.3s', '&:hover': { borderColor: C.p2, bgcolor: C.violetBg },
          }}
        >
          <CloudUpload sx={{ fontSize: 44, color: C.p2, mb: 1 }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: C.text }}>
            Drop document or click to browse
          </Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mt: 0.5 }}>
            Supports images (JPG, PNG) and PDFs
          </Typography>
        </Box>

        {/* File / Preview */}
        {file && (
          <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            {preview ? (
              <Box component="img" src={preview} sx={{ height: 80, borderRadius: '10px', objectFit: 'cover', border: `1px solid ${C.glassB}` }} />
            ) : (
              <Box sx={{ width: 56, height: 56, borderRadius: '12px', bgcolor: C.surface, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <InsertDriveFile sx={{ fontSize: 28, color: C.p2 }} />
              </Box>
            )}
            <Box sx={{ flex: 1, textAlign: 'left' }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', fontWeight: 600, color: C.text }}>{file.name}</Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>
                {(file.size / 1024).toFixed(1)} KB • {file.type || 'unknown'}
              </Typography>
            </Box>
            <IconButton onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); setResult(null) }} sx={{ color: C.text3 }}>
              <Close sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        )}

        {/* Scan Button */}
        <Box onClick={file && !scanning ? handleScan : undefined} sx={{
          mt: 2.5, mx: 'auto', px: 4, py: 1.2, borderRadius: '12px', cursor: file ? 'pointer' : 'default',
          background: file ? G.primary : C.surface, display: 'inline-flex', alignItems: 'center', gap: 1,
          opacity: file ? 1 : 0.5, transition: 'all 0.3s',
          '&:hover': file ? { transform: 'translateY(-1px)' } : {},
        }}>
          {scanning ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : <DocumentScanner sx={{ fontSize: 18, color: '#fff' }} />}
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>
            {scanning ? 'Scanning...' : 'Scan Document'}
          </Typography>
        </Box>
      </GlassCard>

      {/* Results */}
      {result && (
        <GlassCard sx={{ p: 2.5 }} delay={0.2} hover={false}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Extracted Text</Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton onClick={copyText} sx={{ color: C.p2 }}><ContentCopy sx={{ fontSize: 18 }} /></IconButton>
              <IconButton onClick={downloadText} sx={{ color: C.p2 }}><Download sx={{ fontSize: 18 }} /></IconButton>
            </Box>
          </Box>

          {/* Metadata */}
          {(result.language || result.confidence || result.words) && (
            <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
              {result.language && <StatusBadge label={`Language: ${result.language}`} color={C.sky} bg={C.blueBg} />}
              {result.confidence && <StatusBadge label={`Confidence: ${Math.round(result.confidence * 100)}%`} color={C.green} bg={C.greenBg} />}
              {result.words && <StatusBadge label={`Words: ${result.words}`} color={C.amber} bg={C.amberBg} />}
            </Box>
          )}

          <Box sx={{
            p: 2, borderRadius: '12px', bgcolor: C.surface, maxHeight: 350, overflowY: 'auto', whiteSpace: 'pre-wrap',
            fontFamily: MONO, fontSize: '0.78rem', color: C.text, lineHeight: 1.7,
          }}>
            {result.text || 'No text extracted.'}
          </Box>
        </GlassCard>
      )}

      <Snackbar open={toast.open} autoHideDuration={2500} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
