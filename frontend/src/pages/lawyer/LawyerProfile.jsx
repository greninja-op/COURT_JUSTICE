import { useState, useRef } from 'react'
import { Box, Typography, Grid, TextField, IconButton, Snackbar, Alert, Chip } from '@mui/material'
import {
  CameraAlt, Edit, Save, Close, Add, Star, EmojiEvents, Gavel, CalendarToday
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge } from './lawyerTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
    '&.Mui-disabled': { bgcolor: C.surface },
  },
  '& .MuiInputBase-input': { color: C.text, WebkitTextFillColor: C.text },
  '& .MuiInputBase-input.Mui-disabled': { color: C.text2, WebkitTextFillColor: C.text2, opacity: 1 },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
  '& .MuiInputLabel-root.Mui-disabled': { color: C.text3 },
}

const mockProfile = {
  name: 'Adv. Rajan Menon', email: 'rajan.menon@lawfirm.in', phone: '+91 98765 43210',
  barCouncilId: 'KER/2018/04521', enrollmentDate: '2018-06-15',
  courtName: 'High Court of Kerala', experience: '7 years',
  specializations: ['Criminal Law', 'Constitutional Law', 'Civil Litigation'],
  bio: 'Experienced litigation lawyer practicing at the High Court of Kerala with expertise in criminal defense, constitutional matters and civil disputes. Committed to providing accessible legal counsel.',
  availableFrom: '09:00', availableTo: '18:00',
  stats: { cases: 142, wins: 118, pending: 12, experience: 7 },
}

export default function LawyerProfile() {
  const [profile, setProfile] = useState(mockProfile)
  const [editing, setEditing] = useState(false)
  const [avatar, setAvatar] = useState(null)
  const [newSpec, setNewSpec] = useState('')
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })
  const fileRef = useRef()

  const set = (k, v) => setProfile(p => ({ ...p, [k]: v }))
  const removeSpec = (s) => set('specializations', profile.specializations.filter(x => x !== s))
  const addSpec = () => { if (newSpec.trim() && !profile.specializations.includes(newSpec.trim())) { set('specializations', [...profile.specializations, newSpec.trim()]); setNewSpec('') } }

  const handleAvatarChange = (e) => {
    const f = e.target.files[0]
    if (f) { const r = new FileReader(); r.onload = ev => setAvatar(ev.target.result); r.readAsDataURL(f) }
  }

  const handleSave = () => {
    setEditing(false)
    setToast({ open: true, msg: 'Profile saved successfully', sev: 'success' })
  }

  const statCards = [
    { icon: <Gavel sx={{ fontSize: 18 }} />, label: 'Total Cases', value: profile.stats.cases },
    { icon: <EmojiEvents sx={{ fontSize: 18 }} />, label: 'Cases Won', value: profile.stats.wins },
    { icon: <Star sx={{ fontSize: 18 }} />, label: 'Win Rate', value: `${Math.round(profile.stats.wins / profile.stats.cases * 100)}%` },
    { icon: <CalendarToday sx={{ fontSize: 18 }} />, label: 'Experience', value: `${profile.stats.experience} yrs` },
  ]

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
        <SectionHeader label="Account" title="My Profile" />
        <Box onClick={editing ? handleSave : () => setEditing(true)} sx={{
          px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
          background: editing ? G.primary : C.surface, display: 'flex', alignItems: 'center', gap: 0.5,
          border: editing ? 'none' : `1px solid ${C.glassB}`,
          transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' },
        }}>
          {editing ? <Save sx={{ fontSize: 16, color: '#fff' }} /> : <Edit sx={{ fontSize: 16, color: C.text2 }} />}
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: editing ? '#fff' : C.text2 }}>
            {editing ? 'Save Changes' : 'Edit Profile'}
          </Typography>
        </Box>
      </Box>

      {/* Hero Banner */}
      <GlassCard sx={{ p: 0, mb: 2, overflow: 'hidden' }} delay={0.1} hover={false}>
        <Box sx={{ height: 110, background: G.hero, position: 'relative' }} />
        <Box sx={{ px: 3, pb: 3, mt: -5, display: 'flex', alignItems: 'flex-end', gap: 2 }}>
          <Box sx={{ position: 'relative' }}>
            <input ref={fileRef} type="file" hidden accept="image/*" onChange={handleAvatarChange} />
            <Box sx={{
              width: 80, height: 80, borderRadius: '20px', background: avatar ? `url(${avatar}) center/cover` : G.primary,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: `3px solid ${C.surface}`, boxShadow: `0 4px 20px ${C.p1}40`,
            }}>
              {!avatar && <Typography sx={{ fontFamily: FF, fontSize: '1.4rem', fontWeight: 700, color: '#fff' }}>{profile.name.charAt(0)}</Typography>}
            </Box>
            {editing && (
              <IconButton onClick={() => fileRef.current?.click()} sx={{
                position: 'absolute', bottom: -4, right: -4, width: 26, height: 26,
                bgcolor: C.p2, '&:hover': { bgcolor: C.p1 },
              }}>
                <CameraAlt sx={{ fontSize: 14, color: '#fff' }} />
              </IconButton>
            )}
          </Box>
          <Box>
            <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: C.text }}>{profile.name}</Typography>
            <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.p2 }}>{profile.barCouncilId}</Typography>
          </Box>
        </Box>
      </GlassCard>

      {/* Stats Row */}
      <Grid container spacing={1.5} sx={{ mb: 2 }}>
        {statCards.map((s, i) => (
          <Grid item xs={6} md={3} key={i}>
            <GlassCard sx={{ p: 1.8, textAlign: 'center' }} delay={0.15 + i * 0.05}>
              <Box sx={{ color: C.p2, mb: 0.5 }}>{s.icon}</Box>
              <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 800, color: C.text }}>{s.value}</Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>{s.label}</Typography>
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        {/* Professional Details */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 2.5 }} delay={0.25} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 2 }}>Professional Details</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <TextField label="Full Name" size="small" fullWidth sx={inputSx} value={profile.name} onChange={e => set('name', e.target.value)} disabled={!editing} />
              <TextField label="Bar Council ID" size="small" fullWidth sx={inputSx} value={profile.barCouncilId} disabled />
              <TextField label="Court" size="small" fullWidth sx={inputSx} value={profile.courtName} onChange={e => set('courtName', e.target.value)} disabled={!editing} />
              <TextField label="Experience" size="small" fullWidth sx={inputSx} value={profile.experience} onChange={e => set('experience', e.target.value)} disabled={!editing} />
            </Box>
          </GlassCard>
        </Grid>

        {/* Contact & Availability */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 2.5 }} delay={0.3} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 2 }}>Contact & Availability</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <TextField label="Email" size="small" fullWidth sx={inputSx} value={profile.email} onChange={e => set('email', e.target.value)} disabled={!editing} />
              <TextField label="Phone" size="small" fullWidth sx={inputSx} value={profile.phone} onChange={e => set('phone', e.target.value)} disabled={!editing} />
              <Grid container spacing={1.5}>
                <Grid item xs={6}>
                  <TextField label="Available From" size="small" fullWidth type="time" sx={inputSx} value={profile.availableFrom} onChange={e => set('availableFrom', e.target.value)} disabled={!editing} InputLabelProps={{ shrink: true }} />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Available To" size="small" fullWidth type="time" sx={inputSx} value={profile.availableTo} onChange={e => set('availableTo', e.target.value)} disabled={!editing} InputLabelProps={{ shrink: true }} />
                </Grid>
              </Grid>
            </Box>
          </GlassCard>
        </Grid>

        {/* Specializations */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 2.5 }} delay={0.35} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Specializations</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: editing ? 1.5 : 0 }}>
              {profile.specializations.map(s => (
                <Chip key={s} label={s} size="small"
                  onDelete={editing ? () => removeSpec(s) : undefined}
                  deleteIcon={<Close sx={{ fontSize: 12 }} />}
                  sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, bgcolor: C.violetBg, color: C.p2, border: `1px solid ${C.p2}30` }} />
              ))}
            </Box>
            {editing && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField label="Add specialization" size="small" fullWidth sx={inputSx} value={newSpec} onChange={e => setNewSpec(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addSpec()} />
                <IconButton onClick={addSpec} sx={{ color: C.p2 }}><Add /></IconButton>
              </Box>
            )}
          </GlassCard>
        </Grid>

        {/* Bio */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 2.5 }} delay={0.4} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Professional Bio</Typography>
            <TextField multiline rows={5} fullWidth size="small" sx={inputSx} value={profile.bio} onChange={e => set('bio', e.target.value)} disabled={!editing} />
          </GlassCard>
        </Grid>

        {/* Digital Visiting Card */}
        <Grid item xs={12}>
          <GlassCard sx={{ p: 0, overflow: 'hidden' }} delay={0.45}>
            <Box sx={{ px: 3, py: 1.5, borderBottom: `1px solid ${C.glassB}` }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text }}>Digital Visiting Card</Typography>
            </Box>
            <Box sx={{
              p: 3, display: 'flex', alignItems: 'center', gap: 3,
              background: `linear-gradient(135deg, ${C.bg2} 0%, ${C.bg3} 100%)`,
            }}>
              <Box sx={{
                width: 56, height: 56, borderRadius: '16px', background: G.primary,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Typography sx={{ fontFamily: FF, fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>{profile.name.charAt(0)}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text }}>{profile.name}</Typography>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.p2, mb: 0.3 }}>{profile.barCouncilId}</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{profile.courtName} • {profile.experience}</Typography>
                <Box sx={{ display: 'flex', gap: 0.8, mt: 0.8, flexWrap: 'wrap' }}>
                  {profile.specializations.map(s => (
                    <StatusBadge key={s} label={s} color={C.p2} bg={C.violetBg} />
                  ))}
                </Box>
              </Box>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      <Snackbar open={toast.open} autoHideDuration={2500} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
