import { useState } from 'react'
import {
  Box, Typography, Grid, FormControl, Select, MenuItem, CircularProgress,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
} from '@mui/material'
import {
  Summarize as SummarizeIcon,
  Gavel as GavelIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material'
import html2pdf from 'html2pdf.js'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './judgeTheme'

/* ── Mock AI Summary ── */
const mockAISummary = {
  caseId: 'BA-567/2025',
  title: 'AI Analysis: Bail Application vs State',
  generatedAt: 'Feb 02, 2026, 10:14 AM',
  confidenceScore: '94%',
  keyFacts: [
    'Accused (Petitioner) was arrested on Jan 25th, 2026.',
    'Charges filed under Section 379 (Theft) and Section 411 (Dishonestly receiving stolen property).',
    'No prior criminal record found in the database.',
    'Stolen property was NOT recovered from the petitioner\'s possession.',
  ],
  arguments: {
    defense: 'The petitioner claims he purchased the vehicle in good faith and has valid receipts. He alleges false implication due to local political rivalry.',
    prosecution: 'Police claim the receipt is forged and argue that releasing him will allow him to tamper with witnesses.',
  },
  precedents: [
    { name: 'State of Kerala vs. Raneesh (2019)', relevance: 'High - Bail granted in similar Section 411 case.' },
    { name: 'M. Kumar vs. State (2021)', relevance: 'Medium - Bail denied due to flight risk.' },
  ],
  recommendation: 'Grant Bail with Conditions (Surrender Passport).',
}

export default function CaseSummarizer() {
  const [selectedCase, setSelectedCase] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success
  const [error, setError] = useState('')

  const handleSummarize = () => {
    if (!selectedCase) { setError('Please select a case'); return }
    setError(''); setStatus('loading')
    setTimeout(() => setStatus('success'), 2000)
  }

  const handleDownloadReport = () => {
    if (status !== 'success') return
    const el = document.getElementById('printable-summary-area')
    html2pdf().set({
      margin: [0.3, 0.3, 0.3, 0.3],
      filename: `Case_Summary_${mockAISummary.caseId}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, ignoreElements: (e) => e.classList.contains('no-print') },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    }).from(el).save()
  }

  const handleReset = () => { setStatus('idle'); setError('') }

  const gSelect = {
    fontFamily: FF, color: C.text,
    bgcolor: C.glass, backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
    borderRadius: '14px',
    '& fieldset': { borderColor: C.glassB },
    '&:hover fieldset': { borderColor: `${C.p2}60` },
    '&.Mui-focused fieldset': { borderColor: C.p2, boxShadow: `0 0 12px ${C.p2}20` },
    '& .MuiSelect-icon': { color: C.p2, transition: 'transform 0.25s ease' },
    '&.Mui-focused .MuiSelect-icon': { color: C.p2 },
    '& .MuiSelect-select': { py: 1.2 },
  }

  const gMenuProps = {
    PaperProps: {
      sx: {
        bgcolor: C.bg2, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${C.glassB}`, borderRadius: '14px', mt: 0.5,
        boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 30px ${C.p2}10`,
        '& .MuiMenuItem-root': {
          fontFamily: FF, fontSize: '0.84rem', color: C.text, borderRadius: '10px',
          mx: 0.8, my: 0.3, transition: 'all 0.2s',
          '&:hover': { bgcolor: C.violetBg, color: C.p2 },
          '&.Mui-selected': { bgcolor: `${C.p2}18`, color: C.p2, fontWeight: 600,
            '&:hover': { bgcolor: `${C.p2}25` },
          },
        },
      },
    },
  }

  return (
    <Box>
      <SectionHeader
        label="AI-Powered Analysis"
        title={<Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><SummarizeIcon sx={{ fontSize: 28 }} /> AI Case Summarizer</Box>}
      />
      <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, mb: 3, mt: -2 }}>
        Generate comprehensive case summaries with AI analysis for faster judicial review
      </Typography>

      <Grid container spacing={3}>
        {/* ── Left panel — Case selection ── */}
        <Grid item xs={12} md={4}>
          <GlassCard delay={0.05} sx={{ p: 3 }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 2 }}>
              Select Case
            </Typography>

            <FormControl fullWidth sx={{ mb: 2 }}>
              <Select
                value={selectedCase} onChange={(e) => setSelectedCase(e.target.value)}
                displayEmpty disabled={status === 'loading'} sx={gSelect}
                MenuProps={gMenuProps}
              >
                <MenuItem value="" disabled><em style={{ color: C.text3 }}>Case Number</em></MenuItem>
                <MenuItem value="BA-567/2025">BA 567/2025</MenuItem>
                <MenuItem value="WP-1234/2025">WP(C) 1234/2025</MenuItem>
                <MenuItem value="CRL-890/2025">CRL.A 890/2025</MenuItem>
              </Select>
            </FormControl>

            {/* Case details mini card */}
            {selectedCase && status === 'idle' && (
              <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface, mb: 2 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1 }}>Case Details</Typography>
                {[['Type', 'Bail Application'], ['Status', 'Hearing Scheduled'], ['Filed', 'Jan 26, 2026']].map(([l, v]) => (
                  <Typography key={l} sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, mb: 0.3 }}>
                    <Box component="span" sx={{ color: C.text3 }}>{l}:</Box> {v}
                  </Typography>
                ))}
                <Box sx={{ height: 1, bgcolor: C.glassB, my: 1 }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>Sarah Thomas vs Circle Inspector, Kochi</Typography>
              </Box>
            )}

            {/* Error */}
            {error && (
              <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: C.redBg, mb: 2 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.red }}>{error}</Typography>
              </Box>
            )}

            {/* Loading */}
            {status === 'loading' && (
              <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: C.blueBg, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={16} sx={{ color: C.cyan }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.cyan }}>AI is analyzing 50 pages of case documents…</Typography>
              </Box>
            )}

            {/* Success */}
            {status === 'success' && (
              <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: C.greenBg, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckIcon sx={{ fontSize: 16, color: C.green }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.green }}>Analysis complete! Confidence: {mockAISummary.confidenceScore}</Typography>
              </Box>
            )}

            {/* Summarize button */}
            <Box
              onClick={(!selectedCase || status === 'loading' || status === 'success') ? undefined : handleSummarize}
              sx={{
                py: 1.3, borderRadius: '14px', textAlign: 'center',
                cursor: (!selectedCase || status === 'loading' || status === 'success') ? 'default' : 'pointer',
                background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8,
                opacity: (!selectedCase || status === 'loading' || status === 'success') ? 0.45 : 1,
                transition: 'all 0.2s',
                '&:hover': { transform: (!selectedCase || status === 'loading' || status === 'success') ? 'none' : 'translateY(-1px)', boxShadow: `0 4px 20px ${C.p2}40` },
              }}
            >
              {status === 'loading' ? <CircularProgress size={16} sx={{ color: '#fff' }} /> : <SummarizeIcon sx={{ fontSize: 16 }} />}
              {status === 'loading' ? 'Analyzing…' : 'Generate Summary'}
            </Box>

            {status === 'success' && (
              <Box
                onClick={handleReset}
                sx={{
                  mt: 1, py: 1, borderRadius: '12px', textAlign: 'center', cursor: 'pointer',
                  border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.78rem', color: C.text2,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.6,
                  transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
                }}
              >
                <RefreshIcon sx={{ fontSize: 14 }} /> Clear Summary
              </Box>
            )}
          </GlassCard>
        </Grid>

        {/* ── Right panel — Summary ── */}
        <Grid item xs={12} md={8}>
          <GlassCard delay={0.1} sx={{ p: 3, minHeight: 500 }}>
            {status === 'success' ? (
              <Box id="printable-summary-area">
                {/* Header */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <GavelIcon sx={{ fontSize: 20, color: C.p2 }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text }}>{mockAISummary.title}</Typography>
                    </Box>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>Generated: {mockAISummary.generatedAt}</Typography>
                  </Box>
                  <Box className="no-print" sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <StatusBadge label={`Confidence: ${mockAISummary.confidenceScore}`} color={C.green} bg={C.greenBg} />
                    <Box
                      onClick={handleDownloadReport}
                      sx={{
                        px: 1.5, py: 0.6, borderRadius: '10px', cursor: 'pointer',
                        border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.72rem', color: C.text2,
                        display: 'flex', alignItems: 'center', gap: 0.5,
                        transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
                      }}
                    >
                      <DownloadIcon sx={{ fontSize: 14 }} /> Download
                    </Box>
                  </Box>
                </Box>

                <Box sx={{ height: 1, bgcolor: C.glassB, my: 2 }} />

                {/* Key Facts */}
                <Box sx={{ mb: 3 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.p2, mb: 1 }}>Key Facts Extracted</Typography>
                  <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface }}>
                    {mockAISummary.keyFacts.map((f, i) => (
                      <Typography key={i} sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text2, mb: 0.6, pl: 1 }}>• {f}</Typography>
                    ))}
                  </Box>
                </Box>

                {/* Arguments */}
                <Box sx={{ mb: 3 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.p2, mb: 1 }}>Arguments Comparison</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.blueBg, height: '100%' }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 700, color: C.cyan, textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>Defense</Typography>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text2, lineHeight: 1.6 }}>{mockAISummary.arguments.defense}</Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.amberBg, height: '100%' }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 700, color: C.amber, textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1 }}>Prosecution</Typography>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text2, lineHeight: 1.6 }}>{mockAISummary.arguments.prosecution}</Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>

                {/* Precedents */}
                <Box sx={{ mb: 3 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.p2, mb: 1 }}>Relevant Precedents</Typography>
                  <TableContainer sx={{ borderRadius: '14px', border: `1px solid ${C.glassB}`, overflow: 'hidden' }}>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell sx={tableHeaderSx}>Case</TableCell>
                          <TableCell sx={tableHeaderSx}>Relevance</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {mockAISummary.precedents.map((p, i) => (
                          <TableRow key={i} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                            <TableCell sx={{ ...tableCellSx, fontWeight: 600 }}>{p.name}</TableCell>
                            <TableCell sx={tableCellSx}>
                              <StatusBadge
                                label={p.relevance.split(' - ')[0]}
                                color={p.relevance.startsWith('High') ? C.green : C.amber}
                                bg={p.relevance.startsWith('High') ? C.greenBg : C.amberBg}
                              />
                              <Typography component="span" sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, ml: 1 }}>
                                {p.relevance.split(' - ')[1]}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>

                {/* Recommendation */}
                <Box sx={{ p: 2, borderRadius: '14px', background: `linear-gradient(135deg, ${C.p2}15, ${C.pink}10)`, border: `1px solid ${C.p2}30` }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 700, color: C.p2, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.5 }}>AI Recommendation</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.92rem', fontWeight: 700, color: C.text }}>{mockAISummary.recommendation}</Typography>
                </Box>
              </Box>
            ) : (
              /* Idle / loading placeholder */
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 400 }}>
                <Box sx={{ textAlign: 'center' }}>
                  <SummarizeIcon sx={{ fontSize: 64, color: C.text3, mb: 2 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '1rem', color: C.text2, mb: 0.5 }}>
                    {status === 'loading' ? 'Analyzing case documents…' : 'Select a case and generate summary'}
                  </Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>
                    {status === 'loading' ? 'AI is processing court records' : 'AI analysis will appear here'}
                  </Typography>
                  {status === 'loading' && <CircularProgress size={24} sx={{ color: C.p2, mt: 2 }} />}
                </Box>
              </Box>
            )}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  )
}
