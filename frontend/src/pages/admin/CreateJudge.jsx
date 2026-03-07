import { useState } from 'react'
import {
  Box, Typography, Grid, TextField, IconButton, Snackbar, Alert, CircularProgress
} from '@mui/material'
import {
  Person, Email, Badge, Gavel, Lock, Visibility, VisibilityOff, CheckCircle
} from '@mui/icons-material'
import api from '../../api/axios'
import { C, G, FF, MONO, GlassCard, SectionHeader } from './adminTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

export default function CreateJudge() {
  const [form, setForm] = useState({ full_name: '', email: '', employee_id: '', court_hall_number: '', password: '', confirmPassword: '' })
  const [showPw, setShowPw] = useState(false)
  const [showCpw, setShowCpw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); setError('') }

  const validate = () => {
    if (!form.full_name || !form.email || !form.employee_id || !form.password) { setError('All fields except Court Hall are required'); return false }
    if (form.password.length < 8) { setError('Password must be at least 8 characters'); return false }
    if (form.password !== form.confirmPassword) { setError('Passwords do not match'); return false }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Invalid email address'); return false }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    try {
      setLoading(true); setError('')
      const { confirmPassword, ...data } = form
      await api.post('/admin/create-judge', data)
      setSuccess(true)
      setForm({ full_name: '', email: '', employee_id: '', court_hall_number: '', password: '', confirmPassword: '' })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create judge account')
    } finally { setLoading(false) }
  }

  return (
    <Box>
      <SectionHeader label="Judicial Bench" title="Appoint New Judge" />

      <GlassCard sx={{ p: 3, maxWidth: 750 }} delay={0.1} hover={false}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Gavel sx={{ fontSize: 18, color: '#fff' }} />
          </Box>
          <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Judge Account Details</Typography>
        </Box>

        {error && (
          <Box sx={{ p: 1.5, mb: 2, borderRadius: '10px', bgcolor: C.redBg, border: `1px solid ${C.red}30` }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.red }}>{error}</Typography>
          </Box>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField label="Full Name" size="small" fullWidth sx={inputSx} value={form.full_name} onChange={e => set('full_name', e.target.value)}
                placeholder="Hon. Justice John Doe" InputProps={{ startAdornment: <Person sx={{ fontSize: 18, color: C.text3, mr: 1 }} /> }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Email Address" size="small" fullWidth type="email" sx={inputSx} value={form.email} onChange={e => set('email', e.target.value)}
                placeholder="judge.doe@court.gov" InputProps={{ startAdornment: <Email sx={{ fontSize: 18, color: C.text3, mr: 1 }} /> }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Employee ID" size="small" fullWidth sx={inputSx} value={form.employee_id} onChange={e => set('employee_id', e.target.value)}
                placeholder="JDG-2026-001" InputProps={{ startAdornment: <Badge sx={{ fontSize: 18, color: C.text3, mr: 1 }} /> }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Court Hall Number (Optional)" size="small" fullWidth sx={inputSx} value={form.court_hall_number} onChange={e => set('court_hall_number', e.target.value)}
                placeholder="Hall 3A" InputProps={{ startAdornment: <Gavel sx={{ fontSize: 18, color: C.text3, mr: 1 }} /> }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Password" size="small" fullWidth type={showPw ? 'text' : 'password'} sx={inputSx} value={form.password} onChange={e => set('password', e.target.value)}
                placeholder="Min. 8 characters" helperText="Minimum 8 characters"
                InputProps={{
                  startAdornment: <Lock sx={{ fontSize: 18, color: C.text3, mr: 1 }} />,
                  endAdornment: <IconButton onClick={() => setShowPw(!showPw)} sx={{ color: C.text3 }}>{showPw ? <VisibilityOff sx={{ fontSize: 16 }} /> : <Visibility sx={{ fontSize: 16 }} />}</IconButton>,
                }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Confirm Password" size="small" fullWidth type={showCpw ? 'text' : 'password'} sx={inputSx} value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)}
                InputProps={{
                  startAdornment: <Lock sx={{ fontSize: 18, color: C.text3, mr: 1 }} />,
                  endAdornment: <IconButton onClick={() => setShowCpw(!showCpw)} sx={{ color: C.text3 }}>{showCpw ? <VisibilityOff sx={{ fontSize: 16 }} /> : <Visibility sx={{ fontSize: 16 }} />}</IconButton>,
                }} />
            </Grid>
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 3 }}>
            <Box onClick={() => setForm({ full_name: '', email: '', employee_id: '', court_hall_number: '', password: '', confirmPassword: '' })} sx={{
              px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer', border: `1px solid ${C.glassB}`,
              '&:hover': { bgcolor: C.surfaceH },
            }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: C.text3 }}>Clear</Typography>
            </Box>
            <Box component="button" type="submit" disabled={loading} sx={{
              px: 3, py: 0.8, borderRadius: '10px', cursor: 'pointer', border: 'none',
              background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
              opacity: loading ? 0.7 : 1, transition: 'all 0.25s',
              '&:hover': { transform: 'translateY(-1px)' },
            }}>
              {loading ? <CircularProgress size={14} sx={{ color: '#fff' }} /> : <Gavel sx={{ fontSize: 14, color: '#fff' }} />}
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 700, color: '#fff' }}>
                {loading ? 'Creating…' : 'Create Judge Account'}
              </Typography>
            </Box>
          </Box>
        </form>
      </GlassCard>

      {/* Success overlay */}
      {success && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setSuccess(false)}>
          <GlassCard sx={{ width: 380, p: 4, textAlign: 'center', animation: 'jScaleIn 0.3s ease both' }} hover={false} onClick={e => e.stopPropagation()}>
            <CheckCircle sx={{ fontSize: 48, color: C.green, mb: 1.5 }} />
            <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text, mb: 0.5 }}>Judge Account Created</Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>The judge can now log in with their credentials.</Typography>
            <Box onClick={() => setSuccess(false)} sx={{
              mt: 2.5, mx: 'auto', px: 3, py: 0.8, borderRadius: '10px', cursor: 'pointer',
              background: G.primary, display: 'inline-flex',
              '&:hover': { transform: 'translateY(-1px)' },
            }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Done</Typography>
            </Box>
          </GlassCard>
        </Box>
      )}
    </Box>
  )
}
