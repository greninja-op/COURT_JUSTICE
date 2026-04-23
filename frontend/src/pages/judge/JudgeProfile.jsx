import { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, TextField, Avatar, IconButton, Switch, FormControlLabel,
} from '@mui/material'
import {
  Edit as EditIcon,
  CloudUpload as UploadIcon,
  Save as SaveIcon,
  Verified as VerifiedIcon,
  Lock as LockIcon,
  Gavel as GavelIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon,
  CalendarMonth as CalIcon,
  EventBusy as LeaveIcon,
} from '@mui/icons-material'
import api from '../../api/axios'
import { C, G, FF, MONO, GlassCard, SectionHeader } from './judgeTheme'

export default function JudgeProfile() {
  const [profile, setProfile] = useState({
    full_name: '', email: '', phone: '', address: '',
    court_assignment: 'High Court of Kerala - Hall 4',
    digital_signature_url: '', is_on_leave: false,
    leave_start_date: '', leave_end_date: '',
  })
  const [editing, setEditing] = useState(false)
  const [signatureFile, setSignatureFile] = useState(null)
  const [signaturePreview, setSignaturePreview] = useState(null)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => { fetchProfile() }, [])

  const fetchProfile = async () => {
    try {
      const res = await api.get('/users/profile')
      const data = res.data.user || res.data
      setProfile(prev => ({ ...prev, ...data }))
      if (data.digital_signature_url) setSignaturePreview(data.digital_signature_url)
    } catch { setError('Failed to load profile') }
  }

  const handleChange = (field, value) => setProfile({ ...profile, [field]: value })

  const handleSignatureSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Please upload an image file (PNG, JPG)'); return }
    if (file.size > 2 * 1024 * 1024) { setError('Signature file must be less than 2MB'); return }
    setSignatureFile(file)
    const reader = new FileReader()
    reader.onloadend = () => setSignaturePreview(reader.result)
    reader.readAsDataURL(file)
    setError('')
  }

  const handleSave = async () => {
    setLoading(true); setError(''); setSuccess('')
    try {
      if (signatureFile) {
        const formData = new FormData()
        formData.append('signature', signatureFile)
        const uploadRes = await api.post('/judge/upload-signature', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
        profile.digital_signature_url = uploadRes.data.signature_url
      }
      await api.put('/users/profile', profile)
      setSuccess('Profile updated successfully!')
      setEditing(false); setSignatureFile(null)
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) { setError(err.response?.data?.error || 'Failed to update profile') }
    finally { setLoading(false) }
  }

  const handleLeaveToggle = (checked) => {
    if (!checked) setProfile({ ...profile, is_on_leave: false, leave_start_date: '', leave_end_date: '' })
    else setProfile({ ...profile, is_on_leave: checked })
  }

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  /* ── glass input ── */
  const gInput = {
    '& .MuiOutlinedInput-root': {
      fontFamily: FF, color: C.text, bgcolor: C.surface, borderRadius: '14px', fontSize: '0.85rem',
      '& fieldset': { borderColor: C.glassB },
      '&:hover fieldset': { borderColor: C.p2 + '60' },
      '&.Mui-focused fieldset': { borderColor: C.p2 },
      '&.Mui-disabled': { color: C.text3, '& fieldset': { borderColor: C.glassB + '60' } },
    },
    '& .MuiInputLabel-root': { fontFamily: FF, color: C.text3, '&.Mui-focused': { color: C.p2 } },
    '& .MuiFormHelperText-root': { fontFamily: FF, color: C.text3 },
    '& .Mui-disabled': { WebkitTextFillColor: C.text3 },
  }

  /* ── Inline info row ── */
  const InfoRow = ({ icon, label, value, mono }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1.2, borderBottom: `1px solid ${C.glassB}30` }}>
      <Box sx={{ width: 32, height: 32, borderRadius: '10px', bgcolor: C.violetBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {icon}
      </Box>
      <Box sx={{ flex: 1 }}>
        <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</Typography>
        <Typography sx={{ fontFamily: mono ? MONO : FF, fontSize: '0.84rem', color: value ? C.text : C.text3, fontWeight: 500 }}>
          {value || 'Not set'}
        </Typography>
      </Box>
    </Box>
  )

  return (
    <Box>
      <SectionHeader label="Account Settings" title="Profile & Settings" />

      {/* Toasts */}
      {success && (
        <GlassCard sx={{ p: 1.5, mb: 2, border: `1px solid ${C.green}30` }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.green }}>{success}</Typography>
        </GlassCard>
      )}
      {error && (
        <GlassCard sx={{ p: 1.5, mb: 2, border: `1px solid ${C.red}30` }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.red }}>{error}</Typography>
        </GlassCard>
      )}

      {/* ── Profile Hero ── */}
      <GlassCard delay={0.04} sx={{ p: 0, mb: 2.5, position: 'relative', overflow: 'hidden' }}>
        {/* gradient top bar */}
        <Box sx={{ height: 80, background: `linear-gradient(135deg, ${C.p1}50, ${C.p2}40, ${C.pink}30)`, position: 'relative' }}>
          <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: G.primary }} />
        </Box>
        <Box sx={{ px: 3, pb: 3, mt: '-44px', display: 'flex', alignItems: 'flex-end', gap: 2.5, flexWrap: 'wrap' }}>
          <Avatar sx={{
            width: 88, height: 88, fontSize: 32, fontFamily: FF, fontWeight: 700,
            background: G.primary, border: `3px solid ${C.bg}`, boxShadow: `0 4px 20px ${C.p2}30`,
          }}>
            {user.full_name?.charAt(0) || 'J'}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 200, pb: 0.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
              <Typography sx={{ fontFamily: FF, fontSize: '1.4rem', fontWeight: 800, color: C.text }}>{user.full_name || 'Judge'}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4, px: 1, py: 0.3, borderRadius: '8px', bgcolor: `${C.p2}15`, border: `1px solid ${C.p2}30` }}>
                <VerifiedIcon sx={{ fontSize: 13, color: C.p2 }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', fontWeight: 700, color: C.p2, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Verified Judge</Typography>
              </Box>
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text3, mt: 0.3 }}>{user.email || 'judge@court.gov'}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mt: 0.6 }}>
              <GavelIcon sx={{ fontSize: 13, color: C.cyan }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.cyan, fontWeight: 600 }}>{profile.court_assignment}</Typography>
            </Box>
          </Box>
          <Box
            onClick={() => setEditing(!editing)}
            sx={{
              display: 'flex', alignItems: 'center', gap: 0.8, px: 2, py: 1, borderRadius: '12px', cursor: 'pointer',
              border: `1px solid ${editing ? C.p2 : C.glassB}`, bgcolor: editing ? `${C.p2}15` : 'transparent',
              transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}60` },
            }}
          >
            <EditIcon sx={{ fontSize: 16, color: editing ? C.p2 : C.text3 }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: editing ? C.p2 : C.text2 }}>
              {editing ? 'Editing' : 'Edit Profile'}
            </Typography>
          </Box>
        </Box>
      </GlassCard>

      <Grid container spacing={2.5}>
        {/* ── LEFT COLUMN ── */}
        <Grid item xs={12} md={7}>
          {/* Personal Details */}
          <GlassCard delay={0.08} sx={{ p: 3, mb: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <PersonIcon sx={{ fontSize: 18, color: C.p2 }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Personal Details</Typography>
            </Box>

            {!editing ? (
              /* ── View mode: clean rows ── */
              <Box>
                <InfoRow icon={<PersonIcon sx={{ fontSize: 16, color: C.p2 }} />} label="Full Name" value={profile.full_name} />
                <InfoRow icon={<EmailIcon sx={{ fontSize: 16, color: C.cyan }} />} label="Email" value={profile.email} mono />
                <InfoRow icon={<PhoneIcon sx={{ fontSize: 16, color: C.green }} />} label="Phone" value={profile.phone} mono />
                <InfoRow icon={<LocationIcon sx={{ fontSize: 16, color: C.amber }} />} label="Address" value={profile.address} />
              </Box>
            ) : (
              /* ── Edit mode: form fields ── */
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Full Name" size="small" value={profile.full_name} onChange={(e) => handleChange('full_name', e.target.value)} sx={gInput} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Email" size="small" value={profile.email} disabled helperText="Cannot be changed" sx={gInput} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Phone Number" size="small" value={profile.phone} onChange={(e) => handleChange('phone', e.target.value)} sx={gInput} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Address" size="small" value={profile.address} onChange={(e) => handleChange('address', e.target.value)} sx={gInput} />
                </Grid>
              </Grid>
            )}
          </GlassCard>

          {/* Court Assignment */}
          <GlassCard delay={0.1} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <GavelIcon sx={{ fontSize: 18, color: C.cyan }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Court Assignment</Typography>
            </Box>
            <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface, display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ width: 40, height: 40, borderRadius: '12px', bgcolor: C.blueBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GavelIcon sx={{ fontSize: 20, color: C.cyan }} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.p2 }}>{profile.court_assignment}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.4 }}>
                  <LockIcon sx={{ fontSize: 11, color: C.text3 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>Assigned by Administration — contact admin to request changes</Typography>
                </Box>
              </Box>
            </Box>
          </GlassCard>
        </Grid>

        {/* ── RIGHT COLUMN ── */}
        <Grid item xs={12} md={5}>
          {/* Digital Signature */}
          <GlassCard delay={0.12} sx={{ p: 3, mb: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <EditIcon sx={{ fontSize: 18, color: C.pink }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Digital Signature</Typography>
            </Box>

            {signaturePreview ? (
              <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface, textAlign: 'center', mb: 2 }}>
                <img src={signaturePreview} alt="Signature" style={{ maxWidth: '100%', maxHeight: 100, objectFit: 'contain' }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, mt: 1 }}>Current Signature</Typography>
              </Box>
            ) : (
              <Box sx={{ p: 1.5, borderRadius: '12px', bgcolor: C.amberBg, mb: 2 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.amber }}>No signature uploaded. Required for auto-signing judgments.</Typography>
              </Box>
            )}

            <Box
              component="label"
              sx={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8,
                py: 1, borderRadius: '12px', cursor: editing ? 'pointer' : 'default',
                border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.78rem', color: C.text2,
                transition: 'all 0.2s', opacity: editing ? 1 : 0.45,
                '&:hover': editing ? { bgcolor: C.surfaceH, borderColor: C.p2 + '40' } : {},
              }}
            >
              <UploadIcon sx={{ fontSize: 15 }} />
              {signaturePreview ? 'Change Signature' : 'Upload Signature'}
              <input type="file" hidden accept="image/png,image/jpeg,image/jpg" onChange={handleSignatureSelect} disabled={!editing} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.62rem', color: C.text3, mt: 1, textAlign: 'center' }}>
              PNG, JPG (Max 2MB) — Transparent PNG recommended
            </Typography>
          </GlassCard>

          {/* Availability */}
          <GlassCard delay={0.14} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <CalIcon sx={{ fontSize: 18, color: C.amber }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Availability</Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 1.5, borderRadius: '12px', bgcolor: C.surface }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                <LeaveIcon sx={{ fontSize: 18, color: profile.is_on_leave ? C.amber : C.text3 }} />
                <Box>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>On Leave</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>Pauses new hearing assignments</Typography>
                </Box>
              </Box>
              <Switch
                checked={profile.is_on_leave}
                onChange={(e) => handleLeaveToggle(e.target.checked)}
                disabled={!editing}
                size="small"
                sx={{
                  '& .MuiSwitch-switchBase.Mui-checked': { color: C.p2 },
                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: C.p2 },
                  '& .MuiSwitch-track': { bgcolor: C.glassB },
                }}
              />
            </Box>

            {profile.is_on_leave && editing && (
              <Grid container spacing={1.5} sx={{ mt: 1.5 }}>
                <Grid item xs={6}>
                  <TextField fullWidth label="From" type="date" size="small" value={profile.leave_start_date}
                    onChange={(e) => handleChange('leave_start_date', e.target.value)}
                    InputLabelProps={{ shrink: true }} sx={{ ...gInput, '& input': { fontFamily: MONO, fontSize: '0.8rem' } }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <TextField fullWidth label="To" type="date" size="small" value={profile.leave_end_date}
                    onChange={(e) => handleChange('leave_end_date', e.target.value)}
                    InputLabelProps={{ shrink: true }} sx={{ ...gInput, '& input': { fontFamily: MONO, fontSize: '0.8rem' } }}
                  />
                </Grid>
              </Grid>
            )}

            <Box sx={{ p: 1.2, borderRadius: '10px', bgcolor: profile.is_on_leave ? C.amberBg : C.greenBg, mt: 2, textAlign: 'center' }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: profile.is_on_leave ? C.amber : C.green }}>
                {profile.is_on_leave ? 'On leave — no new hearings assigned' : 'Available for assignments'}
              </Typography>
            </Box>
          </GlassCard>
        </Grid>

        {/* ── Save / Cancel Bar ── */}
        {editing && (
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Box
                onClick={() => { setEditing(false); setSignatureFile(null); fetchProfile() }}
                sx={{
                  px: 3, py: 1.2, borderRadius: '14px', cursor: 'pointer',
                  border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.82rem', color: C.text2,
                  transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
                }}
              >
                Cancel
              </Box>
              <Box
                onClick={handleSave}
                sx={{
                  px: 3, py: 1.2, borderRadius: '14px', cursor: loading ? 'default' : 'pointer',
                  background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff',
                  display: 'flex', alignItems: 'center', gap: 0.8,
                  opacity: loading ? 0.6 : 1, transition: 'all 0.2s',
                  '&:hover': { transform: loading ? 'none' : 'translateY(-1px)', boxShadow: `0 6px 24px ${C.p2}40` },
                }}
              >
                <SaveIcon sx={{ fontSize: 16 }} /> {loading ? 'Saving…' : 'Save Changes'}
              </Box>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  )
}
