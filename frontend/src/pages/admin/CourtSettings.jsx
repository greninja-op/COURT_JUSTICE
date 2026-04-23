import { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, TextField, Switch, Snackbar, Alert
} from '@mui/material'
import { Save } from '@mui/icons-material'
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

const switchSx = { '& .MuiSwitch-switchBase.Mui-checked': { color: C.p2 }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: C.p2 } }

export default function CourtSettings() {
  const [s, setS] = useState({
    court_name: 'High Court of Kerala', court_address: 'Ernakulam, Kerala, India',
    court_email: 'hc.kerala@nic.in', court_phone: '+91-484-2395745',
    working_hours_start: '10:00', working_hours_end: '17:00',
    case_filing_fee: 500, max_adjournments: 3, hearing_duration_minutes: 30,
    enable_online_filing: true, enable_video_hearings: true,
    require_lawyer_for_filing: false, auto_assign_judges: true, cnr_prefix: 'KL-HC',
  })
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })

  useEffect(() => {
    api.get('/admin/court-settings').then(r => setS(r.data)).catch(() => {})
  }, [])

  const set = (k, v) => setS(p => ({ ...p, [k]: v }))

  const handleSave = async () => {
    try {
      await api.put('/admin/court-settings', s)
      setToast({ open: true, msg: 'Settings saved', sev: 'success' })
    } catch { setToast({ open: true, msg: 'Failed to save', sev: 'error' }) }
  }

  const features = [
    { key: 'enable_online_filing', label: 'Online Case Filing' },
    { key: 'enable_video_hearings', label: 'Video Hearings' },
    { key: 'require_lawyer_for_filing', label: 'Require Lawyer for Filing' },
    { key: 'auto_assign_judges', label: 'Auto-Assign Judges' },
  ]

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
        <SectionHeader label="Configuration" title="Court Settings" />
        <Box onClick={handleSave} sx={{
          px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
          background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
          transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' },
        }}>
          <Save sx={{ fontSize: 16, color: '#fff' }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Save All</Typography>
        </Box>
      </Box>

      <Grid container spacing={2}>
        {/* Court Info */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 2 }}>Court Information</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <TextField label="Court Name" size="small" fullWidth sx={inputSx} value={s.court_name} onChange={e => set('court_name', e.target.value)} />
              <TextField label="CNR Prefix" size="small" fullWidth sx={inputSx} value={s.cnr_prefix} onChange={e => set('cnr_prefix', e.target.value)} />
              <TextField label="Court Address" size="small" fullWidth multiline rows={2} sx={inputSx} value={s.court_address} onChange={e => set('court_address', e.target.value)} />
              <Grid container spacing={1.5}>
                <Grid item xs={6}>
                  <TextField label="Email" size="small" fullWidth type="email" sx={inputSx} value={s.court_email} onChange={e => set('court_email', e.target.value)} />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Phone" size="small" fullWidth sx={inputSx} value={s.court_phone} onChange={e => set('court_phone', e.target.value)} />
                </Grid>
              </Grid>
            </Box>
          </GlassCard>
        </Grid>

        {/* Operational */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 2.5 }} delay={0.15} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 2 }}>Operational Settings</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Grid container spacing={1.5}>
                <Grid item xs={6}>
                  <TextField label="Hours Start" size="small" fullWidth type="time" sx={inputSx} value={s.working_hours_start} onChange={e => set('working_hours_start', e.target.value)} InputLabelProps={{ shrink: true }} />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Hours End" size="small" fullWidth type="time" sx={inputSx} value={s.working_hours_end} onChange={e => set('working_hours_end', e.target.value)} InputLabelProps={{ shrink: true }} />
                </Grid>
              </Grid>
              <TextField label="Case Filing Fee (₹)" size="small" fullWidth type="number" sx={inputSx} value={s.case_filing_fee} onChange={e => set('case_filing_fee', parseInt(e.target.value) || 0)} />
              <Grid container spacing={1.5}>
                <Grid item xs={6}>
                  <TextField label="Max Adjournments" size="small" fullWidth type="number" sx={inputSx} value={s.max_adjournments} onChange={e => set('max_adjournments', parseInt(e.target.value) || 0)} />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Hearing (min)" size="small" fullWidth type="number" sx={inputSx} value={s.hearing_duration_minutes} onChange={e => set('hearing_duration_minutes', parseInt(e.target.value) || 0)} />
                </Grid>
              </Grid>
            </Box>
          </GlassCard>
        </Grid>

        {/* Features */}
        <Grid item xs={12}>
          <GlassCard sx={{ p: 2.5 }} delay={0.2} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 2 }}>System Features</Typography>
            <Grid container spacing={1.5}>
              {features.map(f => (
                <Grid item xs={12} sm={6} key={f.key}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5, borderRadius: '12px', bgcolor: C.surface }}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{f.label}</Typography>
                    <Switch checked={s[f.key]} onChange={(_, v) => set(f.key, v)} sx={switchSx} />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </GlassCard>
        </Grid>
      </Grid>

      <Snackbar open={toast.open} autoHideDuration={2500} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
