import React, { useState } from 'react'
import {
  Box, Typography, Grid, Table, TableBody, TableCell, TableHead, TableRow,
  IconButton, TextField, InputAdornment, MenuItem
} from '@mui/material'
import {
  Search, FilterList, Add, Visibility, History, Close,
  CalendarToday, LocationOn, Gavel, Description
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './lawyerTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text,
    borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB },
    '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

const mockCases = [
  { id: 1, cnr: 'KLHC010012342025', client: 'Amit Kumar', type: 'Writ Petition (Civil)', opponent: 'State of Kerala', nextHearing: '2026-02-12', stage: 'Admission', status: 'Active', priority: 'High', acts: 'IPC Section 379, 411', filingDate: '2026-01-25', policeStation: 'Palarivattom PS', history: [{ date: '2026-02-12', event: 'Hearing scheduled', status: 'upcoming' }, { date: '2026-02-01', event: 'Counter filed by Respondent', status: 'completed' }, { date: '2026-01-25', event: 'Case Filed', status: 'completed' }] },
  { id: 2, cnr: 'KLHC010056782025', client: 'Priya Raj', type: 'Bail Application', opponent: 'Circle Inspector, Kochi', nextHearing: '2026-02-15', stage: 'Hearing', status: 'Active', priority: 'Critical', acts: 'NDPS Act Section 20(b)(ii)(C)', filingDate: '2026-01-28', policeStation: 'Ernakulam Central PS', history: [{ date: '2026-02-15', event: 'Bail hearing scheduled', status: 'upcoming' }, { date: '2026-02-05', event: 'Public Prosecutor filed objections', status: 'completed' }, { date: '2026-01-28', event: 'Bail application filed', status: 'completed' }] },
  { id: 3, cnr: 'KLHC010099882024', client: 'Green Earth NGO', type: 'Public Interest Litigation', opponent: 'Industrial Corp Ltd', nextHearing: '2026-03-01', stage: 'Evidence', status: 'Pending', priority: 'Medium', acts: 'Environment Protection Act 1986', filingDate: '2024-11-15', policeStation: 'N/A', history: [{ date: '2026-03-01', event: 'Evidence hearing scheduled', status: 'upcoming' }, { date: '2024-11-15', event: 'PIL filed', status: 'completed' }] },
  { id: 4, cnr: 'KLHC010044332024', client: 'Sarah Thomas', type: 'Divorce Petition', opponent: 'Mathew Thomas', nextHearing: 'N/A', stage: 'Verdict Reserved', status: 'Closed', priority: 'Low', acts: 'Hindu Marriage Act Section 13(1)(ia)', filingDate: '2024-03-10', policeStation: 'N/A', history: [{ date: '2026-01-15', event: 'Verdict reserved', status: 'completed' }, { date: '2024-03-10', event: 'Divorce petition filed', status: 'completed' }] },
]

const stageColors = { Admission: { c: C.sky, bg: C.blueBg }, Hearing: { c: C.p2, bg: C.violetBg }, Evidence: { c: C.amber, bg: C.amberBg }, 'Verdict Reserved': { c: C.emerald, bg: C.greenBg } }
const priorityColors = { Critical: { c: C.red, bg: C.redBg }, High: { c: C.amber, bg: C.amberBg }, Medium: { c: C.sky, bg: C.blueBg }, Low: { c: C.text3, bg: C.surface } }

export default function MyDocket() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [stageFilter, setStageFilter] = useState('All')

  const [detailCase, setDetailCase] = useState(null)
  const [timelineCase, setTimelineCase] = useState(null)

  const filtered = mockCases.filter(c => {
    const s = searchTerm.toLowerCase()
    const matchSearch = c.client.toLowerCase().includes(s) || c.cnr.toLowerCase().includes(s) || c.type.toLowerCase().includes(s)
    const matchStage = stageFilter === 'All' || c.stage === stageFilter
    return matchSearch && matchStage
  })

  const totalCases = mockCases.length
  const hearingsThisWeek = mockCases.filter(c => {
    if (c.nextHearing === 'N/A') return false
    const d = new Date(c.nextHearing), now = new Date(), week = new Date(now.getTime() + 7 * 86400000)
    return d >= now && d <= week
  }).length

  return (
    <Box>
      <SectionHeader label="Case Registry" title="My Docket" />

      {/* Quick Stats + Action */}
      <Box sx={{ display: 'flex', gap: 1.5, mb: 2.5, flexWrap: 'wrap', alignItems: 'center', animation: 'jFadeUp 0.5s ease both 0.1s' }}>
        <StatusBadge label={`Total: ${totalCases}`} color={C.p2} bg={C.violetBg} />
        <StatusBadge label={`This Week: ${hearingsThisWeek}`} color={C.amber} bg={C.amberBg} />
        <Box sx={{ flex: 1 }} />
        <Box onClick={() => navigate('/lawyer/file-case')} sx={{
          px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
          background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
          transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 4px 15px ${C.p1}40` },
        }}>
          <Add sx={{ fontSize: 16, color: '#fff' }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>File New Case</Typography>
        </Box>
      </Box>

      {/* Search & Filter */}
      <GlassCard sx={{ p: 2, mb: 2.5 }} delay={0.15} hover={false}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            <TextField fullWidth placeholder="Search by CNR, Client, or Case Type..." size="small"
              value={searchTerm} onChange={e => setSearchTerm(e.target.value)} sx={inputSx}
              InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 18, color: C.text3 }} /></InputAdornment> }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField select fullWidth label="Case Stage" size="small"
              value={stageFilter} onChange={e => setStageFilter(e.target.value)} sx={inputSx}
              InputProps={{ startAdornment: <InputAdornment position="start"><FilterList sx={{ fontSize: 18, color: C.text3 }} /></InputAdornment> }}
            >
              {['All', 'Admission', 'Hearing', 'Evidence', 'Verdict Reserved'].map(s => (
                <MenuItem key={s} value={s} sx={{ fontFamily: FF, fontSize: '0.82rem' }}>{s === 'All' ? 'All Stages' : s}</MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
      </GlassCard>

      {/* Cases Table */}
      <GlassCard sx={{ p: 0, overflow: 'hidden' }} delay={0.25}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {['CNR Number', 'Client & Type', 'Opponent', 'Next Hearing', 'Stage', 'Priority', 'Actions'].map(h => (
                <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} sx={{ ...tableCellSx, textAlign: 'center', py: 6 }}>
                  <Gavel sx={{ fontSize: 40, color: C.text3, opacity: 0.3, mb: 1 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text3 }}>No cases found</Typography>
                </TableCell>
              </TableRow>
            ) : filtered.map(row => (
              <TableRow key={row.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                <TableCell sx={{ ...tableCellSx, fontFamily: MONO, fontSize: '0.72rem', letterSpacing: '0.03em' }}>{row.cnr}</TableCell>
                <TableCell sx={tableCellSx}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{row.client}</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>{row.type}</Typography>
                </TableCell>
                <TableCell sx={tableCellSx}>{row.opponent}</TableCell>
                <TableCell sx={{ ...tableCellSx, fontFamily: MONO, fontSize: '0.78rem', color: row.nextHearing === 'N/A' ? C.text3 : C.text }}>{row.nextHearing}</TableCell>
                <TableCell sx={tableCellSx}>
                  <StatusBadge label={row.stage} color={stageColors[row.stage]?.c || C.text3} bg={stageColors[row.stage]?.bg || C.surface} />
                </TableCell>
                <TableCell sx={tableCellSx}>
                  <StatusBadge label={row.priority} color={priorityColors[row.priority]?.c || C.text3} bg={priorityColors[row.priority]?.bg || C.surface} />
                </TableCell>
                <TableCell sx={tableCellSx}>
                  <Box sx={{ display: 'flex', gap: 0.5 }}>
                    <IconButton size="small" onClick={() => setDetailCase(row)} sx={{ color: C.p2, '&:hover': { bgcolor: C.violetBg } }}>
                      <Visibility sx={{ fontSize: 16 }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => setTimelineCase(row)} sx={{ color: C.text3, '&:hover': { bgcolor: C.surface } }}>
                      <History sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>

      {/* ── Case Detail Overlay ── */}
      {detailCase && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setDetailCase(null)}>
          <GlassCard sx={{ width: 560, maxHeight: '80vh', overflow: 'auto', p: 0, animation: 'jScaleIn 0.3s ease both' }}
            hover={false} onClick={e => e.stopPropagation()}>
            <Box sx={{ px: 3, py: 2, background: G.primary, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>
                  {detailCase.client} vs {detailCase.opponent}
                </Typography>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)' }}>CNR: {detailCase.cnr}</Typography>
              </Box>
              <IconButton onClick={() => setDetailCase(null)} sx={{ color: '#fff' }}><Close sx={{ fontSize: 18 }} /></IconButton>
            </Box>
            <Box sx={{ p: 3 }}>
              <Grid container spacing={2.5}>
                {[
                  { icon: <Gavel />, label: 'Acts & Sections', value: detailCase.acts },
                  { icon: <CalendarToday />, label: 'Filing Date', value: detailCase.filingDate },
                  { icon: <LocationOn />, label: 'Police Station', value: detailCase.policeStation },
                  { icon: <Description />, label: 'Case Type', value: detailCase.type },
                ].map((item, i) => (
                  <Grid item xs={6} key={i}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.5 }}>
                      <Box sx={{ color: C.p2, fontSize: 16 }}>{item.icon}</Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase' }}>{item.label}</Typography>
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{item.value}</Typography>
                  </Grid>
                ))}
              </Grid>
              <Box sx={{ mt: 3, p: 2, borderRadius: '12px', bgcolor: C.violetBg, border: `1px solid ${C.p2}20` }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, mb: 0.5 }}>Current Stage</Typography>
                <StatusBadge label={detailCase.stage} color={stageColors[detailCase.stage]?.c || C.p2} bg={stageColors[detailCase.stage]?.bg || C.surface} />
              </Box>
            </Box>
          </GlassCard>
        </Box>
      )}

      {/* ── Timeline Overlay ── */}
      {timelineCase && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setTimelineCase(null)}>
          <GlassCard sx={{ width: 480, maxHeight: '80vh', overflow: 'auto', p: 0, animation: 'jScaleIn 0.3s ease both' }}
            hover={false} onClick={e => e.stopPropagation()}>
            <Box sx={{ px: 3, py: 2, borderBottom: `1px solid ${C.glassB}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.text }}>Case History</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{timelineCase.client} — {timelineCase.cnr}</Typography>
              </Box>
              <IconButton onClick={() => setTimelineCase(null)} sx={{ color: C.text3 }}><Close sx={{ fontSize: 18 }} /></IconButton>
            </Box>
            <Box sx={{ p: 3 }}>
              {timelineCase.history?.map((evt, i) => (
                <Box key={i} sx={{ display: 'flex', gap: 2, mb: 2, position: 'relative' }}>
                  {i < timelineCase.history.length - 1 && (
                    <Box sx={{ position: 'absolute', left: 15, top: 32, bottom: -16, width: 2, bgcolor: evt.status === 'upcoming' ? C.p2 : C.glassB }} />
                  )}
                  <Box sx={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    bgcolor: evt.status === 'upcoming' ? C.p2 : C.green,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {evt.status === 'upcoming'
                      ? <CalendarToday sx={{ fontSize: 14, color: '#fff' }} />
                      : <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', fontWeight: 700, color: '#fff' }}>✓</Typography>}
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: evt.status === 'upcoming' ? C.p2 : C.text }}>{evt.event}</Typography>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: C.text3 }}>{evt.date}</Typography>
                  </Box>
                  {evt.status === 'upcoming' && <StatusBadge label="Upcoming" color={C.p2} bg={C.violetBg} />}
                </Box>
              ))}
            </Box>
          </GlassCard>
        </Box>
      )}
    </Box>
  )
}
