import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Grid, Table, TableBody, TableCell, TableHead, TableRow, IconButton } from '@mui/material'
import {
  Gavel, EmojiEvents, Schedule, Add, CheckCircle, Cancel, AccessTime
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './lawyerTheme'

const mockData = {
  lawyerName: 'Adv. Rahul Nair',
  stats: { activeCases: 15, winsThisMonth: 4, pendingHearings: 8 },
  todayHearings: [
    { id: 1, time: '10:30 AM', court: 'Court Hall 4', caseNo: 'WP(C) 1234/2025', client: 'Green Earth NGO', status: 'Admission' },
    { id: 2, time: '02:15 PM', court: 'Court Hall 2', caseNo: 'BA 567/2025', client: 'John Doe', status: 'Bail Hearing' },
  ],
  clientRequests: [
    { id: 101, name: 'Amit Kumar', type: 'Property Dispute', message: 'Need help with land grabbing case.', date: '2 hrs ago' },
    { id: 102, name: 'Priya Raj', type: 'Divorce Petition', message: 'Seeking mutual consent divorce.', date: '5 hrs ago' },
  ],
}

const STAT_CARDS = [
  { label: 'Active Cases', key: 'activeCases', icon: <Gavel />, gradient: G.primary },
  { label: 'Wins This Month', key: 'winsThisMonth', icon: <EmojiEvents />, gradient: G.cool },
  { label: 'Hearings Today', key: 'pendingHearings', icon: <Schedule />, gradient: G.warm },
]

export default function LawyerDashboard() {
  const navigate = useNavigate()
  const [requests, setRequests] = useState(mockData.clientRequests)

  const handleAccept = (id) => { setRequests(r => r.filter(x => x.id !== id)) }
  const handleReject = (id) => { setRequests(r => r.filter(x => x.id !== id)) }

  return (
    <Box>
      {/* ── Hero ── */}
      <GlassCard sx={{ px: 4, py: 3, mb: 3, position: 'relative', overflow: 'hidden' }} delay={0} hover={false}>
        <Box sx={{ position: 'absolute', inset: 0, background: G.hero, opacity: 0.12 }} />
        <Box sx={{ position: 'relative' }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', fontWeight: 600, color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 0.5 }}>
            Command Center
          </Typography>
          <Typography sx={{ fontFamily: FF, fontSize: 'clamp(1.4rem,3vw,2rem)', fontWeight: 700, color: C.text, letterSpacing: '-0.02em' }}>
            Welcome, {mockData.lawyerName}
          </Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, mt: 0.5 }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </Typography>
        </Box>
      </GlassCard>

      {/* ── KPI Cards ── */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {STAT_CARDS.map((card, i) => (
          <Grid item xs={12} md={4} key={card.key}>
            <GlassCard sx={{ px: 3, py: 2.5, position: 'relative', overflow: 'hidden' }} delay={0.1 + i * 0.08}>
              <Box sx={{ position: 'absolute', top: -18, right: -10, opacity: 0.1, color: C.p2 }}>
                {card.icon && <card.icon.type sx={{ fontSize: 80 }} />}
              </Box>
              <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 0.5 }}>
                {card.label}
              </Typography>
              <Typography sx={{ fontFamily: MONO, fontSize: '2rem', fontWeight: 700, color: C.text, lineHeight: 1 }}>
                {mockData.stats[card.key]}
              </Typography>
              <Box sx={{ mt: 1.5, height: 3, borderRadius: 2, background: card.gradient, opacity: 0.7 }} />
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* ── Two Column Layout ── */}
      <Grid container spacing={2}>
        {/* Today's Cause List */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 0, overflow: 'hidden' }} delay={0.35}>
            <Box sx={{ px: 2.5, py: 2, borderBottom: `1px solid ${C.glassB}` }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.text }}>
                Today's Cause List
              </Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </Typography>
            </Box>
            <Table size="small">
              <TableHead>
                <TableRow>
                  {['Time', 'Court', 'Client', 'Case No', 'Stage'].map(h => (
                    <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {mockData.todayHearings.map(h => (
                  <TableRow key={h.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                    <TableCell sx={{ ...tableCellSx, fontFamily: MONO, fontSize: '0.78rem', fontWeight: 600, color: C.p2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <AccessTime sx={{ fontSize: 14, color: C.text3 }} /> {h.time}
                      </Box>
                    </TableCell>
                    <TableCell sx={tableCellSx}>{h.court}</TableCell>
                    <TableCell sx={{ ...tableCellSx, fontWeight: 600 }}>{h.client}</TableCell>
                    <TableCell sx={{ ...tableCellSx, fontFamily: MONO, fontSize: '0.75rem', color: C.p2 }}>{h.caseNo}</TableCell>
                    <TableCell sx={tableCellSx}>
                      <StatusBadge label={h.status} color={C.amber} bg={C.amberBg} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GlassCard>
        </Grid>

        {/* Client Requests */}
        <Grid item xs={12} md={6}>
          <GlassCard sx={{ p: 0, overflow: 'hidden' }} delay={0.4}>
            <Box sx={{ px: 2.5, py: 2, borderBottom: `1px solid ${C.glassB}` }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.text }}>
                New Client Requests
              </Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
                Potential clients seeking representation
              </Typography>
            </Box>
            <Box sx={{ p: 2 }}>
              {requests.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 6 }}>
                  <Gavel sx={{ fontSize: 48, color: C.text3, opacity: 0.3, mb: 1 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text3 }}>No pending requests</Typography>
                </Box>
              ) : requests.map((req, i) => (
                <GlassCard key={req.id} sx={{ p: 2, mb: 1.5 }} delay={0.5 + i * 0.08} hover={false}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>{req.name}</Typography>
                      <StatusBadge label={req.type} color={C.p2} bg={C.violetBg} />
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>{req.date}</Typography>
                  </Box>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, mb: 1.5 }}>{req.message}</Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Box onClick={() => handleAccept(req.id)} sx={{
                      flex: 1, py: 0.8, borderRadius: '10px', cursor: 'pointer', textAlign: 'center',
                      bgcolor: C.greenBg, border: '1px solid rgba(74,222,128,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5,
                      transition: 'all 0.2s', '&:hover': { bgcolor: 'rgba(74,222,128,0.18)', transform: 'translateY(-1px)' },
                    }}>
                      <CheckCircle sx={{ fontSize: 14, color: C.green }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.green }}>Accept</Typography>
                    </Box>
                    <Box onClick={() => handleReject(req.id)} sx={{
                      flex: 1, py: 0.8, borderRadius: '10px', cursor: 'pointer', textAlign: 'center',
                      bgcolor: C.redBg, border: '1px solid rgba(248,113,113,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5,
                      transition: 'all 0.2s', '&:hover': { bgcolor: 'rgba(248,113,113,0.18)', transform: 'translateY(-1px)' },
                    }}>
                      <Cancel sx={{ fontSize: 14, color: C.red }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.red }}>Reject</Typography>
                    </Box>
                  </Box>
                </GlassCard>
              ))}
            </Box>
          </GlassCard>
        </Grid>
      </Grid>

      {/* ── Floating File Button ── */}
      <Box onClick={() => navigate('/lawyer/file-case')} sx={{
        position: 'fixed', bottom: 28, left: 14, width: 44, height: 44,
        borderRadius: '12px', cursor: 'pointer',
        background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 4px 20px ${C.p1}40`,
        transition: 'all 0.3s', zIndex: 50,
        '&:hover': { transform: 'translateY(-3px) scale(1.05)', boxShadow: `0 8px 30px ${C.p1}60` },
      }}>
        <Add sx={{ fontSize: 28, color: '#fff' }} />
      </Box>
    </Box>
  )
}
