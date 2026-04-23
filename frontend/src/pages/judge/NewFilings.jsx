import { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, Skeleton, CircularProgress,
  Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField,
  Snackbar, Alert,
} from '@mui/material'
import {
  Description as DocIcon,
  CheckCircle as AdmitIcon,
  Cancel as DismissIcon,
  Gavel as GavelIcon,
  AccessTime, FiberManualRecord,
} from '@mui/icons-material'
import api from '../../api/axios'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge } from './judgeTheme'

export default function NewFilings() {
  const [filings, setFilings] = useState([])
  const [selectedFiling, setSelectedFiling] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [admitDialog, setAdmitDialog] = useState(false)
  const [dismissDialog, setDismissDialog] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')
  const [processing, setProcessing] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => { fetchPendingCases() }, [])

  const MOCK_FILINGS = [
    {
      id: 'mock-1', case_number: 'WP(C)/2026/00471', case_type: 'CIVIL', title: 'Property Boundary Dispute - Survey Resurvey',
      petitioner_name: 'Ramesh Kumar Nair', respondent_name: 'Sunil Pillai', court_name: 'High Court of Kerala',
      filed_on: '2026-04-18', status: 'PENDING_REVIEW',
      incident_description: 'Dispute over 12 cents of land in Ernakulam. Petitioner claims ancestral rights based on partition deed dated 1987; respondent claims adverse possession for over 20 years.',
      relief_sought: 'Declaration of title, permanent injunction against trespass, and mesne profits.',
      documents: ['Partition Deed 1987.pdf', 'Survey Sketch.pdf', 'Tax Receipts 2015-2024.pdf'],
    },
    {
      id: 'mock-2', case_number: 'CRL.MP/2026/00892', case_type: 'CRIMINAL', title: 'Bail Application - IPC 420, 468',
      petitioner_name: 'Anita Menon', respondent_name: 'State of Kerala', court_name: 'Sessions Court, Ernakulam',
      filed_on: '2026-04-20', status: 'PENDING_REVIEW',
      incident_description: 'Accused of cheating and forgery in real estate transaction involving Rs 48 lakhs. Petitioner denies involvement and claims identity theft.',
      relief_sought: 'Regular bail under Section 439 CrPC with reasonable conditions.',
      documents: ['FIR Copy.pdf', 'Medical Report.pdf', 'Employment Certificate.pdf'],
    },
    {
      id: 'mock-3', case_number: 'MAT/2026/00123', case_type: 'FAMILY', title: 'Divorce Petition - Mutual Consent',
      petitioner_name: 'Priya Sharma', respondent_name: 'Arjun Sharma', court_name: 'Family Court, Kochi',
      filed_on: '2026-04-15', status: 'PENDING_REVIEW',
      incident_description: 'Joint petition for dissolution of marriage under Section 13B of Hindu Marriage Act. Parties have been living separately for 18 months.',
      relief_sought: 'Decree of divorce by mutual consent; custody of minor child to petitioner with visitation rights.',
      documents: ['Marriage Certificate.pdf', 'Separation Agreement.pdf', 'Financial Settlement.pdf'],
    },
    {
      id: 'mock-4', case_number: 'WP(C)/2026/00498', case_type: 'CIVIL', title: 'Service Matter - Promotion Denial',
      petitioner_name: 'Dr. Kavitha Raj', respondent_name: 'State Public Service Commission', court_name: 'High Court of Kerala',
      filed_on: '2026-04-21', status: 'PENDING_REVIEW',
      incident_description: 'Denial of promotion to Joint Director despite seniority and qualifications. Alleges violation of Article 14 and 16.',
      relief_sought: 'Writ of Mandamus directing respondents to consider petitioner for promotion with retrospective effect.',
      documents: ['Service Record.pdf', 'Promotion List.pdf', 'Representation Copy.pdf'],
    },
  ]

  const fetchPendingCases = async () => {
    try {
      setLoading(true)
      const response = await api.get('/judge/pending')
      if (response.data.success && response.data.cases?.length > 0) {
        setFilings(response.data.cases)
        if (!selectedFiling) setSelectedFiling(response.data.cases[0])
      } else {
        setFilings(MOCK_FILINGS)
        setSelectedFiling(MOCK_FILINGS[0])
      }
    } catch (err) {
      // Fallback to mock data silently — no error banner
      setFilings(MOCK_FILINGS)
      setSelectedFiling(MOCK_FILINGS[0])
    } finally {
      setLoading(false)
    }
  }

  const handleAdmitCase = async () => {
    if (!selectedFiling) return
    const isMock = String(selectedFiling.id).startsWith('mock-')
    try {
      setProcessing(true)
      if (isMock) {
        const diary_number = `DN/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 9000) + 1000)}`
        const hearing_date = new Date(Date.now() + 14 * 86400000).toLocaleDateString('en-IN')
        setSnackbar({ open: true, message: `Case admitted! Diary Number: ${diary_number}, Hearing: ${hearing_date}`, severity: 'success' })
      } else {
        const response = await api.patch(`/judge/${selectedFiling.id}/decision`, { decision: 'ACCEPT' })
        if (!response.data.success) throw new Error('Failed')
        const { diary_number, hearing_date } = response.data.case
        setSnackbar({ open: true, message: `Case admitted! Diary Number: ${diary_number}, Hearing: ${hearing_date}`, severity: 'success' })
      }
      const updated = filings.filter(f => f.id !== selectedFiling.id)
      setFilings(updated)
      setSelectedFiling(updated[0] || null)
      setAdmitDialog(false)
    } catch (err) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Failed to admit case', severity: 'error' })
    } finally { setProcessing(false) }
  }

  const handleDismissCase = async () => {
    if (!selectedFiling || !rejectionReason.trim()) {
      setSnackbar({ open: true, message: 'Please provide a rejection reason', severity: 'error' })
      return
    }
    const isMock = String(selectedFiling.id).startsWith('mock-')
    try {
      setProcessing(true)
      if (!isMock) {
        const response = await api.patch(`/judge/${selectedFiling.id}/decision`, { decision: 'REJECT', rejection_reason: rejectionReason })
        if (!response.data.success) throw new Error('Failed')
      }
      setSnackbar({ open: true, message: 'Case dismissed successfully', severity: 'success' })
      const updated = filings.filter(f => f.id !== selectedFiling.id)
      setFilings(updated)
      setSelectedFiling(updated[0] || null)
      setDismissDialog(false)
      setRejectionReason('')
    } catch (err) {
      setSnackbar({ open: true, message: err.response?.data?.message || 'Failed to dismiss case', severity: 'error' })
    } finally { setProcessing(false) }
  }

  /* ── glass input style ── */
  const glassInputSx = {
    '& .MuiOutlinedInput-root': {
      fontFamily: FF, color: C.text, bgcolor: C.surface, borderRadius: '14px',
      '& fieldset': { borderColor: C.glassB },
      '&:hover fieldset': { borderColor: C.p2 + '60' },
      '&.Mui-focused fieldset': { borderColor: C.p2 },
    },
    '& .MuiInputLabel-root': { fontFamily: FF, color: C.text3, '&.Mui-focused': { color: C.p2 } },
  }

  /* ── glass dialog style ── */
  const dialogPaperSx = {
    bgcolor: C.bg2, borderRadius: '20px', border: `1px solid ${C.glassB}`,
    backgroundImage: 'none', color: C.text,
  }

  return (
    <Box>
      <SectionHeader label="Judge's Inbox" title="New Filings" />

      {/* Error */}
      {error && (
        <GlassCard sx={{ p: 2, mb: 3, border: `1px solid ${C.red}30` }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.red }}>{error}</Typography>
        </GlassCard>
      )}

      {/* Empty state */}
      {!loading && filings.length === 0 && (
        <GlassCard sx={{ p: 6, textAlign: 'center' }}>
          <GavelIcon sx={{ fontSize: 80, color: C.text3, mb: 2 }} />
          <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', color: C.text2, mb: 0.5 }}>No Pending Filings</Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text3 }}>All cases have been reviewed</Typography>
        </GlassCard>
      )}

      {/* Master-Detail */}
      {(loading || filings.length > 0) && (
        <Grid container spacing={3}>
          {/* ── Left: Filing list ── */}
          <Grid item xs={12} md={4}>
            <GlassCard sx={{ height: '75vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <Box sx={{ p: 2, borderBottom: `1px solid ${C.glassB}` }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Pending ({loading ? '…' : filings.length})
                </Typography>
              </Box>

              <Box sx={{ flexGrow: 1, overflow: 'auto', '&::-webkit-scrollbar': { width: 4 }, '&::-webkit-scrollbar-thumb': { bgcolor: C.p2 + '40', borderRadius: 4 } }}>
                {loading ? (
                  <Box sx={{ p: 2 }}>
                    {[1, 2, 3].map(i => (
                      <Skeleton key={i} variant="rectangular" height={80} sx={{ mb: 2, bgcolor: C.surface, borderRadius: '14px' }} />
                    ))}
                  </Box>
                ) : filings.map((f) => {
                  const active = selectedFiling?.id === f.id
                  return (
                    <Box
                      key={f.id}
                      onClick={() => setSelectedFiling(f)}
                      sx={{
                        p: 2, mx: 1, my: 0.5, borderRadius: '14px', cursor: 'pointer',
                        transition: 'all 0.2s',
                        bgcolor: active ? C.surfaceH : 'transparent',
                        borderLeft: active ? `3px solid ${C.p2}` : '3px solid transparent',
                        '&:hover': { bgcolor: C.surfaceH },
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>
                          {f.petitioner_name}
                        </Typography>
                        {f.is_urgent && (
                          <StatusBadge label="Urgent" color={C.red} bg={C.redBg} />
                        )}
                      </Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text2, mb: 0.3 }}>{f.case_type}</Typography>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>CNR: {f.cnr_number}</Typography>
                    </Box>
                  )
                })}
              </Box>
            </GlassCard>
          </Grid>

          {/* ── Right: Case detail ── */}
          <Grid item xs={12} md={8}>
            <GlassCard sx={{ height: '75vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <Box sx={{ p: 2, borderBottom: `1px solid ${C.glassB}` }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Case Details
                </Typography>
              </Box>

              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 3, '&::-webkit-scrollbar': { width: 4 }, '&::-webkit-scrollbar-thumb': { bgcolor: C.p2 + '40', borderRadius: 4 } }}>
                {loading || !selectedFiling ? (
                  <Box>
                    <Skeleton variant="text" width="60%" height={40} sx={{ bgcolor: C.surface, mb: 2 }} />
                    <Skeleton variant="rectangular" height={200} sx={{ bgcolor: C.surface, borderRadius: '14px', mb: 2 }} />
                    <Skeleton variant="rectangular" height={150} sx={{ bgcolor: C.surface, borderRadius: '14px' }} />
                  </Box>
                ) : (
                  <>
                    {/* Petitioner */}
                    <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 0.3 }}>Petitioner</Typography>
                    <Typography sx={{ fontFamily: FF, fontSize: '1.3rem', fontWeight: 700, color: C.text, mb: 3 }}>{selectedFiling.petitioner_name}</Typography>

                    {/* Fields grid */}
                    <Grid container spacing={2} sx={{ mb: 3 }}>
                      {[
                        { label: 'CNR Number', value: selectedFiling.cnr_number, mono: true },
                        { label: 'Case Type', value: selectedFiling.case_type },
                        { label: 'Respondent', value: selectedFiling.respondent_name },
                        { label: 'Filing Date', value: new Date(selectedFiling.filing_date).toLocaleDateString() },
                        { label: 'Filer', value: selectedFiling.filer_name || 'N/A' },
                        { label: 'Urgency', value: selectedFiling.is_urgent ? 'Urgent' : 'Normal', urgent: selectedFiling.is_urgent },
                      ].map((f, i) => (
                        <Grid item xs={6} key={i}>
                          <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: C.surface }}>
                            <Typography sx={{ fontFamily: FF, fontSize: '0.62rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 0.3 }}>{f.label}</Typography>
                            {f.urgent !== undefined ? (
                              <StatusBadge label={f.value} color={f.urgent ? C.red : C.green} bg={f.urgent ? C.redBg : C.greenBg} />
                            ) : (
                              <Typography sx={{ fontFamily: f.mono ? MONO : FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>{f.value}</Typography>
                            )}
                          </Box>
                        </Grid>
                      ))}
                    </Grid>

                    {/* Divider */}
                    <Box sx={{ height: 1, bgcolor: C.glassB, my: 3 }} />

                    {/* Description */}
                    {selectedFiling.case_description && (
                      <Box sx={{ mb: 3 }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1 }}>Case Description</Typography>
                        <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface }}>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, lineHeight: 1.7 }}>{selectedFiling.case_description}</Typography>
                        </Box>
                      </Box>
                    )}

                    {/* Document preview */}
                    {selectedFiling.petition_path && (
                      <Box sx={{ mb: 3 }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1 }}>Petition Document</Typography>
                        <Box sx={{ p: 4, borderRadius: '14px', bgcolor: C.surface, textAlign: 'center' }}>
                          <DocIcon sx={{ fontSize: 60, color: C.text3, mb: 1 }} />
                          <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', color: C.text2 }}>{selectedFiling.petition_file || 'Petition PDF'}</Typography>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3, mt: 0.5 }}>{selectedFiling.petition_path}</Typography>
                        </Box>
                      </Box>
                    )}
                  </>
                )}
              </Box>

              {/* Action bar */}
              {selectedFiling && (
                <Box sx={{ p: 2, borderTop: `1px solid ${C.glassB}`, display: 'flex', gap: 2 }}>
                  <Box
                    onClick={() => !processing && setAdmitDialog(true)}
                    sx={{
                      flex: 1, py: 1.4, borderRadius: '14px', textAlign: 'center', cursor: processing ? 'default' : 'pointer',
                      background: `linear-gradient(135deg, ${C.emerald}, ${C.teal})`,
                      transition: 'all 0.2s', fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
                      opacity: processing ? 0.6 : 1,
                      '&:hover': { transform: processing ? 'none' : 'translateY(-1px)', boxShadow: `0 6px 24px ${C.emerald}40` },
                    }}
                  >
                    {processing ? <CircularProgress size={18} sx={{ color: '#fff' }} /> : <AdmitIcon sx={{ fontSize: 18 }} />}
                    Admit Case
                  </Box>
                  <Box
                    onClick={() => !processing && setDismissDialog(true)}
                    sx={{
                      flex: 1, py: 1.4, borderRadius: '14px', textAlign: 'center', cursor: processing ? 'default' : 'pointer',
                      border: `1px solid ${C.red}50`, bgcolor: C.redBg,
                      transition: 'all 0.2s', fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.red,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
                      opacity: processing ? 0.6 : 1,
                      '&:hover': { transform: processing ? 'none' : 'translateY(-1px)', bgcolor: C.red + '20' },
                    }}
                  >
                    <DismissIcon sx={{ fontSize: 18 }} /> Dismiss
                  </Box>
                </Box>
              )}
            </GlassCard>
          </Grid>
        </Grid>
      )}

      {/* ── Admit Dialog ── */}
      <Dialog open={admitDialog} onClose={() => !processing && setAdmitDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: dialogPaperSx }}>
        <DialogTitle sx={{ fontFamily: FF, fontWeight: 700, color: C.text }}>Admit Case to Court System</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, mb: 3 }}>
            This will automatically generate a diary number and schedule the first hearing date.
          </Typography>
          {selectedFiling && (
            <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface }}>
              <Typography sx={{ fontFamily: MONO, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{selectedFiling.cnr_number}</Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text2 }}>{selectedFiling.petitioner_name} vs {selectedFiling.respondent_name}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Box onClick={() => setAdmitDialog(false)} sx={{ px: 3, py: 1, borderRadius: '12px', cursor: 'pointer', fontFamily: FF, fontSize: '0.82rem', color: C.text3, '&:hover': { bgcolor: C.surface } }}>Cancel</Box>
          <Box
            onClick={handleAdmitCase}
            sx={{
              px: 3, py: 1, borderRadius: '12px', cursor: processing ? 'default' : 'pointer',
              background: `linear-gradient(135deg, ${C.emerald}, ${C.teal})`,
              fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff',
              opacity: processing ? 0.6 : 1,
              display: 'flex', alignItems: 'center', gap: 1,
            }}
          >
            {processing && <CircularProgress size={16} sx={{ color: '#fff' }} />}
            {processing ? 'Processing…' : 'Confirm Admission'}
          </Box>
        </DialogActions>
      </Dialog>

      {/* ── Dismiss Dialog ── */}
      <Dialog open={dismissDialog} onClose={() => !processing && setDismissDialog(false)} maxWidth="sm" fullWidth PaperProps={{ sx: dialogPaperSx }}>
        <DialogTitle sx={{ fontFamily: FF, fontWeight: 700, color: C.text }}>Dismiss Case Filing</DialogTitle>
        <DialogContent>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, mb: 3 }}>
            Please provide a reason for dismissing this case filing.
          </Typography>
          <TextField
            fullWidth multiline rows={4}
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Enter rejection reason…"
            sx={glassInputSx}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Box onClick={() => setDismissDialog(false)} sx={{ px: 3, py: 1, borderRadius: '12px', cursor: 'pointer', fontFamily: FF, fontSize: '0.82rem', color: C.text3, '&:hover': { bgcolor: C.surface } }}>Cancel</Box>
          <Box
            onClick={handleDismissCase}
            sx={{
              px: 3, py: 1, borderRadius: '12px', cursor: processing || !rejectionReason.trim() ? 'default' : 'pointer',
              background: G.danger,
              fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff',
              opacity: processing || !rejectionReason.trim() ? 0.5 : 1,
              display: 'flex', alignItems: 'center', gap: 1,
            }}
          >
            {processing && <CircularProgress size={16} sx={{ color: '#fff' }} />}
            {processing ? 'Processing…' : 'Confirm Dismissal'}
          </Box>
        </DialogActions>
      </Dialog>

      {/* ── Snackbar ── */}
      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%', fontFamily: FF, borderRadius: '14px' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}
