import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Box, Typography, Grid, TextField, Select, MenuItem, FormControl, InputLabel,
} from '@mui/material'
import {
  ArrowBack as BackIcon,
  Description as DocIcon,
  Image as ImageIcon,
  Verified as SignIcon,
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge } from './judgeTheme'

/* ── Mock Hearing Data ── */
const mockHearingData = {
  caseId: 'BA 567/2025',
  petitioner: 'Sarah Thomas',
  respondent: 'Circle Inspector, Kochi',
  courtHall: 'Court Hall 4',
  documents: [
    { id: 1, title: 'Bail Application (Main)', type: 'pdf' },
    { id: 2, title: 'Police FIR Report', type: 'pdf' },
    { id: 3, title: 'Medical Certificate', type: 'image' },
  ],
  pastOrders: [
    { date: '2026-01-20', order: 'Notice issued to Public Prosecutor. Case adjourned.' },
    { date: '2026-01-28', order: 'Prosecutor requested time to file counter. Granted.' },
  ],
}

export default function Courtroom() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const hearingId = searchParams.get('hearing')

  const [selectedDoc, setSelectedDoc] = useState(mockHearingData.documents[0])
  const [todaysOrder, setTodaysOrder] = useState('')
  const [nextAction, setNextAction] = useState('Adjourn Case')
  const [nextDate, setNextDate] = useState('')

  const handleSignAndUpload = () => {
    if (!todaysOrder.trim()) { alert("Please write today's order before signing."); return }
    if (nextAction === 'Adjourn Case' && !nextDate) { alert('Please select next hearing date.'); return }
    alert('Order digitally signed and uploaded successfully!')
    navigate('/judge')
  }

  /* ── glass input ── */
  const gInput = {
    '& .MuiOutlinedInput-root': {
      fontFamily: FF, color: C.text, bgcolor: C.surface, borderRadius: '14px',
      '& fieldset': { borderColor: C.glassB },
      '&:hover fieldset': { borderColor: C.p2 + '60' },
      '&.Mui-focused fieldset': { borderColor: C.p2 },
    },
    '& .MuiInputLabel-root': { fontFamily: FF, color: C.text3, '&.Mui-focused': { color: C.p2 } },
  }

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
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <SectionHeader label={`${mockHearingData.courtHall} · Case: ${mockHearingData.caseId}`} title="Hearing Console" />
        <Box
          onClick={() => navigate('/judge')}
          sx={{
            px: 2, py: 1, borderRadius: '12px', cursor: 'pointer',
            border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.8rem',
            color: C.text2, display: 'flex', alignItems: 'center', gap: 0.8,
            transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH, borderColor: C.p2 + '40' },
          }}
        >
          <BackIcon sx={{ fontSize: 16 }} /> Exit Courtroom
        </Box>
      </Box>

      {/* Case banner */}
      <GlassCard delay={0.05} sx={{ p: 2.5, mb: 3, position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: G.cool }} />
        <Typography sx={{ fontFamily: FF, fontSize: '1.05rem', fontWeight: 700, color: C.text }}>
          {mockHearingData.petitioner} vs {mockHearingData.respondent}
        </Typography>
        <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', color: C.text3, mt: 0.5 }}>
          Bail Application · {mockHearingData.caseId}
        </Typography>
      </GlassCard>

      {/* Split view */}
      <Grid container spacing={3}>
        {/* ── Left: Documents ── */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ height: '68vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: `1px solid ${C.glassB}` }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Case Documents
              </Typography>
            </Box>

            {/* Document tabs */}
            <Box sx={{ p: 1.5, borderBottom: `1px solid ${C.glassB}`, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {mockHearingData.documents.map((doc) => {
                const active = selectedDoc.id === doc.id
                return (
                  <Box
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    sx={{
                      px: 1.5, py: 0.8, borderRadius: '10px', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', gap: 0.6,
                      bgcolor: active ? C.surfaceH : 'transparent',
                      border: `1px solid ${active ? C.p2 + '40' : 'transparent'}`,
                      transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
                    }}
                  >
                    {doc.type === 'pdf'
                      ? <DocIcon sx={{ fontSize: 15, color: active ? C.p2 : C.text3 }} />
                      : <ImageIcon sx={{ fontSize: 15, color: active ? C.p2 : C.text3 }} />
                    }
                    <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: active ? C.text : C.text2 }}>{doc.title}</Typography>
                  </Box>
                )
              })}
            </Box>

            {/* Viewer placeholder */}
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: C.surface, m: 1.5, borderRadius: '14px' }}>
              <Box sx={{ textAlign: 'center' }}>
                {selectedDoc.type === 'pdf'
                  ? <DocIcon sx={{ fontSize: 72, color: C.text3, mb: 1 }} />
                  : <ImageIcon sx={{ fontSize: 72, color: C.text3, mb: 1 }} />
                }
                <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', color: C.text2 }}>
                  {selectedDoc.title}
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', color: C.text3, mt: 0.5 }}>Document preview would appear here</Typography>
              </Box>
            </Box>
          </GlassCard>
        </Grid>

        {/* ── Right: Judicial Action ── */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ height: '68vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Box sx={{ p: 2, borderBottom: `1px solid ${C.glassB}` }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Judicial Action
              </Typography>
            </Box>

            <Box sx={{ flexGrow: 1, overflow: 'auto', p: 3, '&::-webkit-scrollbar': { width: 4 }, '&::-webkit-scrollbar-thumb': { bgcolor: C.p2 + '40', borderRadius: 4 } }}>
              {/* History */}
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1.5 }}>History</Typography>
              <Box sx={{ p: 2, borderRadius: '14px', bgcolor: C.surface, mb: 3, maxHeight: 150, overflow: 'auto' }}>
                {mockHearingData.pastOrders.map((o, i) => (
                  <Box key={i} sx={{ mb: i < mockHearingData.pastOrders.length - 1 ? 2 : 0 }}>
                    <StatusBadge label={new Date(o.date).toLocaleDateString()} color={C.cyan} bg={C.blueBg} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, mt: 0.5 }}>{o.order}</Typography>
                    {i < mockHearingData.pastOrders.length - 1 && <Box sx={{ height: 1, bgcolor: C.glassB, mt: 1.5 }} />}
                  </Box>
                ))}
              </Box>

              {/* Today's Order */}
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1 }}>Today's Order</Typography>
              <TextField
                fullWidth multiline rows={6}
                value={todaysOrder} onChange={(e) => setTodaysOrder(e.target.value)}
                placeholder="Type the daily order here…"
                sx={{ ...gInput, mb: 3 }}
              />

              {/* Next Action */}
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1 }}>Next Action</Typography>
              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <Select value={nextAction} onChange={(e) => setNextAction(e.target.value)} sx={gSelect}
                  MenuProps={gMenuProps}
                >
                  <MenuItem value="Adjourn Case">Adjourn Case</MenuItem>
                  <MenuItem value="Reserve Judgment">Reserve Judgment</MenuItem>
                  <MenuItem value="Dispose">Dispose</MenuItem>
                </Select>
              </FormControl>

              {nextAction === 'Adjourn Case' && (
                <TextField
                  fullWidth type="date" size="small"
                  value={nextDate} onChange={(e) => setNextDate(e.target.value)}
                  sx={{ ...gInput, mb: 2, '& input': { fontFamily: MONO, color: C.text } }}
                  InputLabelProps={{ shrink: true }}
                  label="Next Hearing Date"
                />
              )}
            </Box>

            {/* Sign button */}
            <Box sx={{ p: 2, borderTop: `1px solid ${C.glassB}` }}>
              <Box
                onClick={handleSignAndUpload}
                sx={{
                  py: 1.4, borderRadius: '14px', textAlign: 'center', cursor: 'pointer',
                  background: G.primary, fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
                  transition: 'all 0.2s',
                  '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 6px 24px ${C.p2}40` },
                }}
              >
                <SignIcon sx={{ fontSize: 18 }} /> Sign & Upload Order
              </Box>
            </Box>
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  )
}
