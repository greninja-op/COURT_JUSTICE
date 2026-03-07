import { useState } from 'react'
import {
  Box, Typography, Grid, TextField, Switch, Snackbar, Alert
} from '@mui/material'
import { Security, Notifications, Storage, Email, Save } from '@mui/icons-material'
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

const TABS = [
  { label: 'Security', icon: <Security sx={{ fontSize: 14 }} /> },
  { label: 'Notifications', icon: <Notifications sx={{ fontSize: 14 }} /> },
  { label: 'Storage', icon: <Storage sx={{ fontSize: 14 }} /> },
  { label: 'Email', icon: <Email sx={{ fontSize: 14 }} /> },
]

export default function Settings() {
  const [tab, setTab] = useState(0)
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })

  const [sec, setSec] = useState({ jwt_expiry_days: 30, password_min_length: 8, require_2fa: false, session_timeout_minutes: 60, max_login_attempts: 5, lockout_duration_minutes: 30 })
  const [notif, setNotif] = useState({ email_notifications: true, sms_notifications: false, push_notifications: true, notify_case_updates: true, notify_hearing_reminders: true, notify_judgment_published: true, reminder_hours_before: 24 })
  const [store, setStore] = useState({ max_file_size_mb: 10, allowed_file_types: 'pdf,doc,docx,jpg,png', storage_provider: 'minio', auto_backup: true, backup_frequency_days: 7, retention_period_years: 10 })
  const [email, setEmail] = useState({ smtp_host: 'smtp.gmail.com', smtp_port: 587, smtp_user: 'noreply@court.gov', smtp_password: '', from_email: 'noreply@court.gov', from_name: 'LexiNode' })

  const handleSave = () => setToast({ open: true, msg: 'Settings saved', sev: 'success' })

  const ToggleRow = ({ label, checked, onChange }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1.5, borderRadius: '12px', bgcolor: C.surface, mb: 1 }}>
      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{label}</Typography>
      <Switch checked={checked} onChange={(_, v) => onChange(v)} sx={switchSx} />
    </Box>
  )

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
        <SectionHeader label="System" title="System Settings" />
        <Box onClick={handleSave} sx={{
          px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
          background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
          transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' },
        }}>
          <Save sx={{ fontSize: 16, color: '#fff' }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Save</Typography>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ display: 'flex', gap: 0.5, mb: 2.5 }}>
        {TABS.map((t, i) => (
          <Box key={t.label} onClick={() => setTab(i)} sx={{
            px: 1.8, py: 0.7, borderRadius: '10px', cursor: 'pointer',
            bgcolor: tab === i ? C.violetBg : 'transparent',
            border: tab === i ? `1px solid ${C.p2}40` : '1px solid transparent',
            display: 'flex', alignItems: 'center', gap: 0.6, transition: 'all 0.2s',
            '&:hover': { bgcolor: C.surfaceH },
          }}>
            <Box sx={{ color: tab === i ? C.p2 : C.text3 }}>{t.icon}</Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: tab === i ? C.p2 : C.text3 }}>{t.label}</Typography>
          </Box>
        ))}
      </Box>

      {/* Security */}
      {tab === 0 && (
        <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField label="JWT Expiry (days)" size="small" fullWidth type="number" sx={inputSx} value={sec.jwt_expiry_days} onChange={e => setSec({ ...sec, jwt_expiry_days: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Min Password Length" size="small" fullWidth type="number" sx={inputSx} value={sec.password_min_length} onChange={e => setSec({ ...sec, password_min_length: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Session Timeout (min)" size="small" fullWidth type="number" sx={inputSx} value={sec.session_timeout_minutes} onChange={e => setSec({ ...sec, session_timeout_minutes: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Max Login Attempts" size="small" fullWidth type="number" sx={inputSx} value={sec.max_login_attempts} onChange={e => setSec({ ...sec, max_login_attempts: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Lockout Duration (min)" size="small" fullWidth type="number" sx={inputSx} value={sec.lockout_duration_minutes} onChange={e => setSec({ ...sec, lockout_duration_minutes: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12}>
              <ToggleRow label="Require Two-Factor Authentication" checked={sec.require_2fa} onChange={v => setSec({ ...sec, require_2fa: v })} />
            </Grid>
          </Grid>
        </GlassCard>
      )}

      {/* Notifications */}
      {tab === 1 && (
        <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Channels</Typography>
          <ToggleRow label="Email Notifications" checked={notif.email_notifications} onChange={v => setNotif({ ...notif, email_notifications: v })} />
          <ToggleRow label="SMS Notifications" checked={notif.sms_notifications} onChange={v => setNotif({ ...notif, sms_notifications: v })} />
          <ToggleRow label="Push Notifications" checked={notif.push_notifications} onChange={v => setNotif({ ...notif, push_notifications: v })} />
          <Box sx={{ height: 16 }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Event Types</Typography>
          <ToggleRow label="Case Status Updates" checked={notif.notify_case_updates} onChange={v => setNotif({ ...notif, notify_case_updates: v })} />
          <ToggleRow label="Hearing Reminders" checked={notif.notify_hearing_reminders} onChange={v => setNotif({ ...notif, notify_hearing_reminders: v })} />
          <ToggleRow label="Judgment Published" checked={notif.notify_judgment_published} onChange={v => setNotif({ ...notif, notify_judgment_published: v })} />
          <TextField label="Reminder Hours Before Hearing" size="small" type="number" sx={{ ...inputSx, mt: 2 }} value={notif.reminder_hours_before} onChange={e => setNotif({ ...notif, reminder_hours_before: parseInt(e.target.value) || 0 })} />
        </GlassCard>
      )}

      {/* Storage */}
      {tab === 2 && (
        <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField label="Max File Size (MB)" size="small" fullWidth type="number" sx={inputSx} value={store.max_file_size_mb} onChange={e => setStore({ ...store, max_file_size_mb: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Storage Provider" size="small" fullWidth sx={inputSx} value={store.storage_provider} onChange={e => setStore({ ...store, storage_provider: e.target.value })} />
            </Grid>
            <Grid item xs={12}>
              <TextField label="Allowed File Types" size="small" fullWidth sx={inputSx} value={store.allowed_file_types} onChange={e => setStore({ ...store, allowed_file_types: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Backup Frequency (days)" size="small" fullWidth type="number" sx={inputSx} value={store.backup_frequency_days} onChange={e => setStore({ ...store, backup_frequency_days: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Retention Period (years)" size="small" fullWidth type="number" sx={inputSx} value={store.retention_period_years} onChange={e => setStore({ ...store, retention_period_years: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12}>
              <ToggleRow label="Enable Automatic Backups" checked={store.auto_backup} onChange={v => setStore({ ...store, auto_backup: v })} />
            </Grid>
          </Grid>
        </GlassCard>
      )}

      {/* Email */}
      {tab === 3 && (
        <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField label="SMTP Host" size="small" fullWidth sx={inputSx} value={email.smtp_host} onChange={e => setEmail({ ...email, smtp_host: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="SMTP Port" size="small" fullWidth type="number" sx={inputSx} value={email.smtp_port} onChange={e => setEmail({ ...email, smtp_port: parseInt(e.target.value) || 0 })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="SMTP Username" size="small" fullWidth sx={inputSx} value={email.smtp_user} onChange={e => setEmail({ ...email, smtp_user: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="SMTP Password" size="small" fullWidth type="password" sx={inputSx} value={email.smtp_password} onChange={e => setEmail({ ...email, smtp_password: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="From Email" size="small" fullWidth type="email" sx={inputSx} value={email.from_email} onChange={e => setEmail({ ...email, from_email: e.target.value })} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="From Name" size="small" fullWidth sx={inputSx} value={email.from_name} onChange={e => setEmail({ ...email, from_name: e.target.value })} />
            </Grid>
          </Grid>
        </GlassCard>
      )}

      <Snackbar open={toast.open} autoHideDuration={2500} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
