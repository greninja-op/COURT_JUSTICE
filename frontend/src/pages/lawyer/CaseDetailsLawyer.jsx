import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Box, Typography, Grid, IconButton, Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material'
import {
  ArrowBack, Gavel, Description, NotificationsActive, StickyNote2,
  Download, Visibility, CalendarToday, Person, LocationOn
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './lawyerTheme'

const TABS = ['Overview', 'Documents', 'Orders', 'Private Notes']
const TAB_ICONS = [<Gavel sx={{ fontSize: 14 }} />, <Description sx={{ fontSize: 14 }} />, <NotificationsActive sx={{ fontSize: 14 }} />, <StickyNote2 sx={{ fontSize: 14 }} />]

const mockCases = {
  '1': {
    title: 'Rahul Menon vs State of Kerala', caseNumber: 'KL/HC/2025/123456', type: 'Criminal',
    status: 'Active', court: 'High Court of Kerala', judge: 'Hon. Justice Priya Nair',
    filedDate: '2025-01-15', nextHearing: '2026-03-10', description: 'Criminal appeal challenging conviction under Section 302 IPC. Primary defense argued procedural irregularities during investigation.',
    documents: [
      { id: 1, name: 'FIR Copy.pdf', type: 'FIR', date: '2025-01-10', size: '2.1 MB' },
      { id: 2, name: 'Charge Sheet.pdf', type: 'Legal', date: '2025-02-20', size: '5.4 MB' },
      { id: 3, name: 'Witness Statement.pdf', type: 'Evidence', date: '2025-03-05', size: '1.2 MB' },
    ],
    orders: [
      { id: 1, date: '2025-02-01', judge: 'Justice Priya Nair', summary: 'Bail granted on surety of ₹1,00,000', type: 'Bail Order' },
      { id: 2, date: '2025-03-15', judge: 'Justice Priya Nair', summary: 'Next hearing fixed for arguments on charge', type: 'Adjournment' },
    ],
  },
  '2': {
    title: 'Priya Sharma vs ABC Corporation', caseNumber: 'KL/DC/2025/789012', type: 'Civil',
    status: 'Active', court: 'District Court, Ernakulam', judge: 'Hon. Justice Rajan Kumar',
    filedDate: '2025-02-01', nextHearing: '2026-03-20', description: 'Civil suit for damages arising from breach of employment contract. Plaintiff seeks compensation of ₹25,00,000.',
    documents: [
      { id: 1, name: 'Employment Contract.pdf', type: 'Agreement', date: '2024-06-15', size: '3.2 MB' },
      { id: 2, name: 'Termination Letter.pdf', type: 'Notice', date: '2025-01-20', size: '0.8 MB' },
    ],
    orders: [
      { id: 1, date: '2025-02-15', judge: 'Justice Rajan Kumar', summary: 'Issued summons to defendant', type: 'Summons' },
    ],
  },
  '3': {
    title: 'State vs Anand Kumar', caseNumber: 'KL/SC/2024/456789', type: 'Criminal',
    status: 'Disposed', court: 'Sessions Court, Thrissur', judge: 'Hon. Justice Meera Devi',
    filedDate: '2024-06-10', nextHearing: null, description: 'Case under NDPS Act. Accused acquitted due to lack of corroborating evidence and procedural lapses.',
    documents: [
      { id: 1, name: 'Judgment.pdf', type: 'Judgment', date: '2025-01-30', size: '8.7 MB' },
    ],
    orders: [
      { id: 1, date: '2025-01-30', judge: 'Justice Meera Devi', summary: 'Accused acquitted on all charges', type: 'Final Judgment' },
    ],
  },
  '4': {
    title: 'Lakshmi vs Suresh (Divorce)', caseNumber: 'KL/FC/2025/112233', type: 'Family',
    status: 'Active', court: 'Family Court, Kochi', judge: 'Hon. Justice Anjali Menon',
    filedDate: '2025-03-01', nextHearing: '2026-04-05', description: 'Mutual consent divorce petition under Section 13B of Hindu Marriage Act. Parties have agreed on settlement terms.',
    documents: [
      { id: 1, name: 'Marriage Certificate.pdf', type: 'Certificate', date: '2018-05-20', size: '1.1 MB' },
      { id: 2, name: 'Settlement Deed.pdf', type: 'Agreement', date: '2025-02-25', size: '2.4 MB' },
    ],
    orders: [
      { id: 1, date: '2025-03-10', judge: 'Justice Anjali Menon', summary: 'First motion granted. 6-month cooling period commenced.', type: 'First Motion' },
    ],
  },
}

export default function CaseDetailsLawyer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [notes, setNotes] = useState('')

  const c = mockCases[id]
  if (!c) return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography sx={{ fontFamily: FF, fontSize: '1rem', color: C.text3 }}>Case not found</Typography>
    </Box>
  )

  const statusColor = { Active: C.green, Disposed: C.text3, Pending: C.amber }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
        <IconButton onClick={() => navigate(-1)} sx={{ color: C.text3 }}><ArrowBack /></IconButton>
        <Box>
          <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: C.p2, letterSpacing: 1, textTransform: 'uppercase' }}>Case File</Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: C.text }}>{c.title}</Typography>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ display: 'flex', gap: 0.5, mb: 2.5 }}>
        {TABS.map((t, i) => (
          <Box key={t} onClick={() => setTab(i)} sx={{
            px: 1.8, py: 0.7, borderRadius: '10px', cursor: 'pointer',
            bgcolor: tab === i ? C.violetBg : 'transparent',
            border: tab === i ? `1px solid ${C.p2}40` : '1px solid transparent',
            display: 'flex', alignItems: 'center', gap: 0.6, transition: 'all 0.2s',
            '&:hover': { bgcolor: C.surfaceH },
          }}>
            <Box sx={{ color: tab === i ? C.p2 : C.text3 }}>{TAB_ICONS[i]}</Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: tab === i ? C.p2 : C.text3 }}>{t}</Typography>
          </Box>
        ))}
      </Box>

      {/* Overview Tab */}
      {tab === 0 && (
        <Grid container spacing={2}>
          <Grid item xs={12} md={7}>
            <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 2 }}>Case Information</Typography>
              <Grid container spacing={2}>
                {[
                  { icon: <Description sx={{ fontSize: 14 }} />, label: 'Case No.', value: c.caseNumber },
                  { icon: <Gavel sx={{ fontSize: 14 }} />, label: 'Type', value: c.type },
                  { icon: <LocationOn sx={{ fontSize: 14 }} />, label: 'Court', value: c.court },
                  { icon: <Person sx={{ fontSize: 14 }} />, label: 'Judge', value: c.judge },
                  { icon: <CalendarToday sx={{ fontSize: 14 }} />, label: 'Filed', value: c.filedDate },
                  { icon: <CalendarToday sx={{ fontSize: 14 }} />, label: 'Next Hearing', value: c.nextHearing || 'N/A' },
                ].map((item, i) => (
                  <Grid item xs={6} key={i}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.3 }}>
                      <Box sx={{ color: C.p2 }}>{item.icon}</Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>{item.label}</Typography>
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text, pl: 2.8 }}>{item.value}</Typography>
                  </Grid>
                ))}
              </Grid>
              <Box sx={{ mt: 2, pt: 2, borderTop: `1px solid ${C.glassB}` }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, mb: 0.5 }}>Description</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text2, lineHeight: 1.7 }}>{c.description}</Typography>
              </Box>
            </GlassCard>
          </Grid>
          <Grid item xs={12} md={5}>
            <GlassCard sx={{ p: 2.5 }} delay={0.15} hover={false}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Status</Typography>
              <StatusBadge label={c.status.toUpperCase()} color={statusColor[c.status] || C.text3} bg={c.status === 'Active' ? C.greenBg : C.surface} />
              <Box sx={{ mt: 2.5, p: 2, borderRadius: '12px', bgcolor: C.surface }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, mb: 0.3 }}>Quick Stats</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>Documents: {c.documents.length}</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>Orders: {c.orders.length}</Typography>
              </Box>
            </GlassCard>
          </Grid>
        </Grid>
      )}

      {/* Documents Tab */}
      {tab === 1 && (
        <GlassCard sx={{ p: 0 }} delay={0.1} hover={false}>
          <Table>
            <TableHead>
              <TableRow>
                {['Document', 'Type', 'Date', 'Size', ''].map(h => (
                  <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {c.documents.map(d => (
                <TableRow key={d.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                  <TableCell sx={tableCellSx}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Description sx={{ fontSize: 16, color: C.p2 }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>{d.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={tableCellSx}><StatusBadge label={d.type} color={C.sky} bg={C.blueBg} /></TableCell>
                  <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text3 }}>{d.date}</Typography></TableCell>
                  <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{d.size}</Typography></TableCell>
                  <TableCell sx={tableCellSx}>
                    <Box sx={{ display: 'flex', gap: 0.5 }}>
                      <IconButton sx={{ color: C.p2 }}><Visibility sx={{ fontSize: 16 }} /></IconButton>
                      <IconButton sx={{ color: C.text3 }}><Download sx={{ fontSize: 16 }} /></IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </GlassCard>
      )}

      {/* Orders Tab */}
      {tab === 2 && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {c.orders.map(o => (
            <GlassCard key={o.id} sx={{ p: 2 }} delay={0.1}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                <Box>
                  <StatusBadge label={o.type} color={C.p2} bg={C.violetBg} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text, mt: 0.8 }}>{o.summary}</Typography>
                </Box>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{o.date}</Typography>
              </Box>
              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>By {o.judge}</Typography>
            </GlassCard>
          ))}
        </Box>
      )}

      {/* Notes Tab */}
      {tab === 3 && (
        <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Private Case Notes</Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mb: 1.5 }}>These notes are visible only to you and are not part of the official record.</Typography>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Add your private notes about this case..."
            style={{
              width: '100%', minHeight: 250, padding: '16px', borderRadius: '12px',
              backgroundColor: C.surface, border: `1px solid ${C.glassB}`, color: C.text,
              fontFamily: MONO, fontSize: '0.82rem', lineHeight: 1.7, resize: 'vertical', outline: 'none',
            }}
          />
        </GlassCard>
      )}
    </Box>
  )
}
