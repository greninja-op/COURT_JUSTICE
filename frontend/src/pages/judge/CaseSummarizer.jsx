import { useState } from 'react'
import {
  Box, Typography, Paper, Grid, FormControl, InputLabel, Select, MenuItem,
  Button, Card, CardContent, Divider, Chip, CircularProgress, Alert, List, ListItem, ListItemText,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from '@mui/material'
import {
  Summarize as SummarizeIcon,
  Gavel as GavelIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckIcon
} from '@mui/icons-material'
import html2pdf from 'html2pdf.js'

// Mock AI Summary Data
const mockAISummary = {
  caseId: "BA-567/2025",
  title: "AI Analysis: Bail Application vs State",
  generatedAt: "Feb 02, 2026, 10:14 AM",
  confidenceScore: "94%",
  keyFacts: [
    "Accused (Petitioner) was arrested on Jan 25th, 2026.",
    "Charges filed under Section 379 (Theft) and Section 411 (Dishonestly receiving stolen property).",
    "No prior criminal record found in the database.",
    "Stolen property was NOT recovered from the petitioner's possession."
  ],
  arguments: {
    defense: "The petitioner claims he purchased the vehicle in good faith and has valid receipts. He alleges false implication due to local political rivalry.",
    prosecution: "Police claim the receipt is forged and argue that releasing him will allow him to tamper with witnesses."
  },
  precedents: [
    { name: "State of Kerala vs. Raneesh (2019)", relevance: "High - Bail granted in similar Section 411 case." },
    { name: "M. Kumar vs. State (2021)", relevance: "Medium - Bail denied due to flight risk." }
  ],
  recommendation: "Grant Bail with Conditions (Surrender Passport)."
}

export default function CaseSummarizer() {
  const [selectedCase, setSelectedCase] = useState('')
  const [status, setStatus] = useState('idle') // 'idle', 'loading', 'success'
  const [error, setError] = useState('')

  const handleSummarize = () => {
    if (!selectedCase) {
      setError('Please select a case')
      return
    }

    setError('')
    setStatus('loading')

    // Simulate AI processing with 2 second delay
    setTimeout(() => {
      setStatus('success')
    }, 2000)
  }

  const handleDownloadReport = () => {
    if (status !== 'success') return

    const element = document.getElementById('printable-summary-area')
    const opt = {
      margin: [0.3, 0.3, 0.3, 0.3], // Reduced margins (Top, Left, Bottom, Right)
      filename: `Case_Summary_${mockAISummary.caseId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true,
        ignoreElements: (element) => element.classList.contains('no-print')
      },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] } // This prevents splitting
    }
    html2pdf().set(opt).from(element).save()
  }

  const handleReset = () => {
    setStatus('idle')
    setError('')
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ color: 'error.main', fontWeight: 600 }}>
        <SummarizeIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
        AI Case Summarizer
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Generate comprehensive case summaries with AI analysis for faster judicial review
      </Typography>

      <Grid container spacing={3}>
        {/* Case Selection */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Select Case
            </Typography>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <InputLabel>Case Number</InputLabel>
              <Select
                value={selectedCase}
                onChange={(e) => setSelectedCase(e.target.value)}
                label="Case Number"
                disabled={status === 'loading'}
              >
                <MenuItem value="BA-567/2025">BA 567/2025</MenuItem>
                <MenuItem value="WP-1234/2025">WP(C) 1234/2025</MenuItem>
                <MenuItem value="CRL-890/2025">CRL.A 890/2025</MenuItem>
              </Select>
            </FormControl>

            {selectedCase && status === 'idle' && (
              <Card variant="outlined" sx={{ mb: 2, bgcolor: 'grey.50' }}>
                <CardContent>
                  <Typography variant="subtitle2" gutterBottom>
                    Case Details
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Type:</strong> Bail Application
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Status:</strong> Hearing Scheduled
                  </Typography>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    <strong>Filed:</strong> Jan 26, 2026
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="caption" color="text.secondary">
                    Sarah Thomas vs Circle Inspector, Kochi
                  </Typography>
                </CardContent>
              </Card>
            )}

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            {status === 'loading' && (
              <Alert severity="info" sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <CircularProgress size={20} />
                  <Typography variant="body2">
                    AI is analyzing 50 pages of case documents...
                  </Typography>
                </Box>
              </Alert>
            )}

            {status === 'success' && (
              <Alert severity="success" sx={{ mb: 2 }} icon={<CheckIcon />}>
                <Typography variant="body2">
                  Analysis complete! Confidence: {mockAISummary.confidenceScore}
                </Typography>
              </Alert>
            )}

            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSummarize}
              disabled={!selectedCase || status === 'loading' || status === 'success'}
              startIcon={status === 'loading' ? <CircularProgress size={20} /> : <SummarizeIcon />}
            >
              {status === 'loading' ? 'Analyzing...' : 'Generate Summary'}
            </Button>

            {status === 'success' && (
              <Button
                fullWidth
                variant="outlined"
                sx={{ mt: 1 }}
                startIcon={<RefreshIcon />}
                onClick={handleReset}
              >
                Clear Summary
              </Button>
            )}
          </Paper>
        </Grid>

        {/* Summary Display */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, minHeight: 500 }}>
            {status === 'success' ? (
              <Box id="printable-summary-area">
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      <GavelIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
                      {mockAISummary.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Generated: {mockAISummary.generatedAt}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }} className="no-print">
                    <Chip 
                      label={`Confidence: ${mockAISummary.confidenceScore}`} 
                      color="success" 
                      size="small"
                    />
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<DownloadIcon />}
                      onClick={handleDownloadReport}
                    >
                      Download
                    </Button>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Key Facts Section */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ color: 'primary.main' }}>
                    Key Facts Extracted
                  </Typography>
                  <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                    <List dense>
                      {mockAISummary.keyFacts.map((fact, index) => (
                        <ListItem key={index} sx={{ py: 0.5 }}>
                          <ListItemText
                            primary={`• ${fact}`}
                            primaryTypographyProps={{ variant: 'body2' }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Paper>
                </Box>

                {/* Arguments Table */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ color: 'primary.main' }}>
                    Arguments Comparison
                  </Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table>
                      <TableHead>
                        <TableRow sx={{ bgcolor: 'grey.100' }}>
                          <TableCell sx={{ width: '50%', fontWeight: 'bold' }}>Defense Position</TableCell>
                          <TableCell sx={{ width: '50%', fontWeight: 'bold' }}>Prosecution Position</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell sx={{ verticalAlign: 'top', bgcolor: 'blue.50' }}>
                            <Typography variant="body2">
                              {mockAISummary.arguments.defense}
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ verticalAlign: 'top', bgcolor: 'orange.50' }}>
                            <Typography variant="body2">
                              {mockAISummary.arguments.prosecution}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>

                {/* Precedents */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ color: 'primary.main' }}>
                    Relevant Precedents
                  </Typography>
                  <List dense>
                    {mockAISummary.precedents.map((precedent, index) => (
                      <ListItem key={index} sx={{ py: 1 }}>
                        <Card variant="outlined" sx={{ width: '100%' }}>
                          <CardContent sx={{ py: 1.5 }}>
                            <Typography variant="body2" fontWeight="bold" gutterBottom>
                              {precedent.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {precedent.relevance}
                            </Typography>
                          </CardContent>
                        </Card>
                      </ListItem>
                    ))}
                  </List>
                </Box>

                {/* Recommendation */}
                <Box sx={{ mb: 2 }}>
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ color: 'primary.main' }}>
                    AI Recommendation
                  </Typography>
                  <Alert severity="warning" sx={{ bgcolor: 'warning.light' }}>
                    <Typography variant="body1" fontWeight="bold">
                      {mockAISummary.recommendation}
                    </Typography>
                  </Alert>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Typography variant="caption" color="text.secondary">
                  ⚠️ This is an AI-generated summary for judicial assistance. Final decisions rest with the presiding judge.
                </Typography>
              </Box>
            ) : (
              <Box sx={{ textAlign: 'center', py: 10, color: 'text.secondary' }}>
                <SummarizeIcon sx={{ fontSize: 80, opacity: 0.3, mb: 2 }} />
                <Typography variant="h6" gutterBottom>
                  No Summary Generated
                </Typography>
                <Typography variant="body2">
                  Select a case and click "Generate Summary" to see AI analysis
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Alert severity="warning" sx={{ mt: 3 }}>
        <Typography variant="body2">
          <strong>Judicial Note:</strong> This AI tool analyzes case documents and generates summaries to assist in judicial review.
          It does not replace judicial discretion or legal expertise.
        </Typography>
      </Alert>
    </Box>
  )
}
