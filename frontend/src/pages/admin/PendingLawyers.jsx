import { useState, useEffect } from 'react'
import {
  Box, Typography, Table, TableHead, TableBody, TableRow, TableCell,
  TextField, CircularProgress, IconButton, Snackbar, Alert
} from '@mui/material'
import { CheckCircle, Cancel, Visibility, Close } from '@mui/icons-material'
import api from '../../api/axios'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './adminTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

export default function PendingLawyers() {
  const [lawyers, setLawyers] = useState([])
  const [selected, setSelected] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })

  useEffect(() => { fetchPending() }, [])

  const fetchPending = async () => {
    try { const r = await api.get('/admin/pending-lawyers'); setLawyers(r.data.lawyers || []) }
    catch { setToast({ open: true, msg: 'Failed to fetch lawyers', sev: 'error' }) }
    finally { setLoading(false) }
  }

  const handleApprove = async () => {
    try {
      await api.put(`/admin/verify-lawyer/${selected.id}`, { status: 'VERIFIED' })
      setToast({ open: true, msg: 'Lawyer approved', sev: 'success' })
      setSelected(null); fetchPending()
    } catch { setToast({ open: true, msg: 'Error approving lawyer', sev: 'error' }) }
  }

  const handleReject = async () => {
    try {
      await api.put(`/admin/verify-lawyer/${selected.id}`, { status: 'REJECTED', reason: rejectReason })
      setToast({ open: true, msg: 'Lawyer rejected', sev: 'success' })
      setSelected(null); setRejectReason(''); fetchPending()
    } catch { setToast({ open: true, msg: 'Error rejecting lawyer', sev: 'error' }) }
  }

  return (
    <Box>
      <SectionHeader label="Verification" title="Pending Lawyer Approvals" />
      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3, mb: 2.5, mt: -2 }}>
        Verify Bar Council IDs and approve lawyer registrations
      </Typography>

      <GlassCard sx={{ p: 0 }} delay={0.1} hover={false}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress size={24} sx={{ color: C.p2 }} /></Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                {['Name', 'Email', 'Bar Council ID', 'Registered', 'Status', ''].map(h => (
                  <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {lawyers.length === 0 ? (
                <TableRow><TableCell colSpan={6} sx={{ ...tableCellSx, textAlign: 'center', color: C.text3, py: 4 }}>No pending approvals</TableCell></TableRow>
              ) : lawyers.map(l => (
                <TableRow key={l.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                  <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{l.full_name}</Typography></TableCell>
                  <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>{l.email}</Typography></TableCell>
                  <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', color: C.p2 }}>{l.bar_council_id}</Typography></TableCell>
                  <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{new Date(l.created_at).toLocaleDateString()}</Typography></TableCell>
                  <TableCell sx={tableCellSx}><StatusBadge label="PENDING" color={C.amber} bg={C.amberBg} /></TableCell>
                  <TableCell sx={tableCellSx}>
                    <Box onClick={() => setSelected(l)} sx={{
                      px: 1.5, py: 0.5, borderRadius: '8px', cursor: 'pointer',
                      background: G.primary, display: 'inline-flex', alignItems: 'center', gap: 0.5,
                      transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)' },
                    }}>
                      <Visibility sx={{ fontSize: 14, color: '#fff' }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: '#fff' }}>Review</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </GlassCard>

      {/* Review Overlay */}
      {selected && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setSelected(null)}>
          <GlassCard sx={{ width: 480, p: 0, animation: 'jScaleIn 0.3s ease both' }} hover={false} onClick={e => e.stopPropagation()}>
            <Box sx={{ px: 3, py: 2, borderBottom: `1px solid ${C.glassB}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.text }}>Review Registration</Typography>
              <IconButton onClick={() => setSelected(null)} sx={{ color: C.text3 }}><Close sx={{ fontSize: 18 }} /></IconButton>
            </Box>
            <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                { label: 'Name', value: selected.full_name },
                { label: 'Email', value: selected.email },
                { label: 'Bar Council ID', value: selected.bar_council_id },
              ].map((r, i) => (
                <Box key={i}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: C.text3 }}>{r.label}</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>{r.value}</Typography>
                </Box>
              ))}
              <TextField label="Rejection Reason (if rejecting)" size="small" fullWidth multiline rows={2} sx={{ ...inputSx, mt: 1 }}
                value={rejectReason} onChange={e => setRejectReason(e.target.value)} />
            </Box>
            <Box sx={{ px: 3, py: 2, borderTop: `1px solid ${C.glassB}`, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
              <Box onClick={rejectReason ? handleReject : undefined} sx={{
                px: 2, py: 0.7, borderRadius: '10px', cursor: rejectReason ? 'pointer' : 'default',
                bgcolor: rejectReason ? C.redBg : C.surface, border: `1px solid ${rejectReason ? C.red + '40' : C.glassB}`,
                display: 'flex', alignItems: 'center', gap: 0.5, opacity: rejectReason ? 1 : 0.5,
              }}>
                <Cancel sx={{ fontSize: 14, color: C.red }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.red }}>Reject</Typography>
              </Box>
              <Box onClick={handleApprove} sx={{
                px: 2, py: 0.7, borderRadius: '10px', cursor: 'pointer',
                background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
                transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)' },
              }}>
                <CheckCircle sx={{ fontSize: 14, color: '#fff' }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: '#fff' }}>Approve</Typography>
              </Box>
            </Box>
          </GlassCard>
        </Box>
      )}

      <Snackbar open={toast.open} autoHideDuration={2500} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
