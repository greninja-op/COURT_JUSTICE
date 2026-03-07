import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button, Divider,
  Avatar, Alert, CircularProgress, Chip, Stack, Box, Typography
} from '@mui/material'
import {
  Block as BlockIcon,
  CheckCircle as ActivateIcon,
  Verified as VerifiedIcon,
  Cancel as RejectIcon,
} from '@mui/icons-material'
import api from '../api/axios'

const ROLE_BG = { ADMIN: '#ef4444', JUDGE: '#f59e0b', LAWYER: '#3b82f6', CIVILIAN: '#6b7280' }

function InfoRow({ label, value }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', py: 0.9, borderBottom: '1px solid', borderColor: 'divider' }}>
      <Typography variant="body2" color="text.secondary" sx={{ minWidth: 140, flexShrink: 0 }}>{label}</Typography>
      <Typography variant="body2" fontWeight={500} sx={{ textAlign: 'right', wordBreak: 'break-word', ml: 2 }}>{value ?? '—'}</Typography>
    </Box>
  )
}

function SectionLabel({ children }) {
  return (
    <Typography variant="overline" color="text.disabled"
      sx={{ display: 'block', mt: 2.5, mb: 0.5, fontSize: '0.65rem', letterSpacing: 1.2 }}>
      {children}
    </Typography>
  )
}

/**
 * UserProfileModal
 * Props:
 *   open        – boolean
 *   userId      – number | null  (triggers data fetch when set)
 *   onClose     – () => void
 *   onRefresh   – () => void  (called after any status change so parent can reload its table)
 */
export default function UserProfileModal({ open, userId, onClose, onRefresh }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Fetch every time dialog opens with a userId
  const handleEnter = async () => {
    if (!userId) return
    setUser(null)
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const res = await api.get(`/admin/users/${userId}`)
      setUser(res.data.user)
    } catch {
      setError('Failed to load user details')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    setUser(null)
    setError('')
    setSuccess('')
    onClose()
  }

  const handleToggleStatus = async () => {
    if (!user) return
    setActionLoading(true)
    setError('')
    setSuccess('')
    try {
      await api.patch(`/admin/users/${user.id}/status`, { is_verified: !user.is_verified })
      setSuccess(`Account ${!user.is_verified ? 'activated' : 'deactivated'} successfully`)
      setUser(prev => ({ ...prev, is_verified: !prev.is_verified }))
      onRefresh?.()
    } catch {
      setError('Failed to update account status')
    } finally {
      setActionLoading(false)
    }
  }

  const handleVerifyLawyer = async (approve) => {
    if (!user) return
    setActionLoading(true)
    setError('')
    setSuccess('')
    try {
      await api.patch(`/admin/lawyers/${user.id}/verify`, { approved: approve })
      setSuccess(approve ? 'Lawyer verified successfully' : 'Lawyer application rejected')
      if (approve) {
        setUser(prev => ({ ...prev, is_verified: true }))
      } else {
        onRefresh?.()
        handleClose()
        return
      }
      onRefresh?.()
    } catch {
      setError('Failed to process lawyer verification')
    } finally {
      setActionLoading(false)
    }
  }

  const formatDate = (d) => {
    if (!d) return '—'
    return new Date(d).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="sm"
      fullWidth
      TransitionProps={{ onEnter: handleEnter }}
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      {/* Coloured Header */}
      <DialogTitle sx={{ p: 0 }}>
        <Box sx={{
          background: user ? (ROLE_BG[user.role] || '#6b7280') : '#6b7280',
          px: 3, pt: 3, pb: 3, color: 'white'
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar sx={{ width: 52, height: 52, bgcolor: 'rgba(255,255,255,0.25)', fontSize: '1.4rem', fontWeight: 700 }}>
              {user?.full_name?.charAt(0)?.toUpperCase() || '?'}
            </Avatar>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                {loading ? 'Loading…' : (user?.full_name || '—')}
              </Typography>
              {user && (
                <Stack direction="row" spacing={1} mt={0.5}>
                  <Chip label={user.role} size="small"
                    sx={{ bgcolor: 'rgba(255,255,255,0.25)', color: 'white', fontWeight: 600 }} />
                  <Chip
                    label={user.is_verified ? 'Active' : 'Pending'}
                    size="small"
                    sx={{
                      bgcolor: user.is_verified ? 'rgba(34,197,94,0.35)' : 'rgba(251,191,36,0.35)',
                      color: 'white', fontWeight: 600
                    }}
                  />
                </Stack>
              )}
            </Box>
          </Box>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ px: 3, pt: 2, pb: 1 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : error && !user ? (
          <Alert severity="error">{error}</Alert>
        ) : user ? (
          <>
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            {/* Contact & Account */}
            <SectionLabel>Contact & Account</SectionLabel>
            <InfoRow label="Email" value={user.email} />
            <InfoRow label="Phone" value={user.phone} />
            <InfoRow label="Address" value={user.address} />
            <InfoRow label="Member since" value={formatDate(user.created_at)} />
            <InfoRow label="Last updated" value={formatDate(user.updated_at)} />

            {/* Judge */}
            {user.role === 'JUDGE' && (
              <>
                <SectionLabel>Judge Details</SectionLabel>
                <InfoRow label="Employee ID" value={user.employee_id} />
                <InfoRow label="Court Hall" value={user.court_hall_number} />
              </>
            )}

            {/* ── Lawyer Details ── */}
            {user.role === 'LAWYER' && (
              <>
                <SectionLabel>Lawyer Details</SectionLabel>
                <InfoRow label="Bar Council ID" value={user.bar_council_id} />

                {/* Compact stat strip */}
                <Box sx={{ display: 'flex', gap: 2, mt: 1.5, mb: 0.5 }}>
                  {[
                    { n: user.total_cases ?? 0, l: 'Cases' },
                    { n: user.wins ?? 0, l: 'Wins' },
                    { n: user.losses ?? 0, l: 'Losses' },
                  ].map(({ n, l }) => (
                    <Box key={l} sx={{
                      flex: 1, textAlign: 'center', py: 1.5,
                      bgcolor: 'action.hover', borderRadius: 2
                    }}>
                      <Typography variant="h6" fontWeight={700} lineHeight={1}>{n}</Typography>
                      <Typography variant="caption" color="text.secondary">{l}</Typography>
                    </Box>
                  ))}
                </Box>

                {!user.is_verified && (
                  <>
                    <Alert severity="warning" sx={{ mt: 2, mb: 1.5 }}>
                      Awaiting verification — review Bar Council ID then approve or reject.
                    </Alert>
                    <Stack direction="row" spacing={1.5}>
                      <Button variant="contained" color="success" startIcon={<VerifiedIcon />}
                        disabled={actionLoading} onClick={() => handleVerifyLawyer(true)}>
                        Verify
                      </Button>
                      <Button variant="outlined" color="error" startIcon={<RejectIcon />}
                        disabled={actionLoading} onClick={() => handleVerifyLawyer(false)}>
                        Reject
                      </Button>
                    </Stack>
                  </>
                )}
              </>
            )}

            {/* Civilian */}
            {user.role === 'CIVILIAN' && user.linked_lawyer_id && (
              <>
                <SectionLabel>Civilian Details</SectionLabel>
                <InfoRow label="Linked Lawyer ID" value={`#${user.linked_lawyer_id}`} />
              </>
            )}
          </>
        ) : null}
      </DialogContent>

      <Divider sx={{ mt: 1.5 }} />
      <DialogActions sx={{ px: 3, py: 2, justifyContent: 'space-between' }}>
        {user && (
          <Button
            variant="outlined"
            color={user.is_verified ? 'error' : 'success'}
            startIcon={user.is_verified ? <BlockIcon /> : <ActivateIcon />}
            disabled={actionLoading}
            onClick={handleToggleStatus}
          >
            {actionLoading ? 'Updating…' : user.is_verified ? 'Deactivate' : 'Activate'}
          </Button>
        )}
        <Button onClick={handleClose} variant="contained">Close</Button>
      </DialogActions>
    </Dialog>
  )
}
