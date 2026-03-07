/* ═══ My Cases — Azure Glass Theme ═══ */
import { useState } from 'react';
import { Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Tooltip } from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Gavel as GavelIcon,
  Close as CloseIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './civilianTheme';

export default function MyCases() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedCase, setSelectedCase] = useState(null);

  const [cases] = useState([
    { id: 1, cnr: 'KLHC010012342025', title: 'Land Boundary Dispute', type: 'Civil Suit', respondent: 'Ravi Menon', filingDate: '2025-12-10', status: 'Active', nextHearing: 'Feb 12, 2026' },
    { id: 2, cnr: 'KLHC010056782026', title: 'Defective Laptop Refund', type: 'Consumer Complaint', respondent: 'XYZ Electronics Ltd.', filingDate: '2026-01-15', status: 'Pending', nextHearing: 'Admission Hearing' },
    { id: 3, cnr: 'KLHC010099882024', title: 'Traffic Signal Violation', type: 'Motor Vehicle Act', respondent: 'State of Kerala', filingDate: '2024-11-05', status: 'Closed', nextHearing: 'N/A' },
  ]);

  const filteredCases = cases.filter(c => {
    const matchSearch = c.respondent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cnr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus = filterStatus === 'All' || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const statusColor = (s) => s === 'Active' ? { c: C.emerald, bg: C.greenBg } : s === 'Pending' ? { c: C.amber, bg: C.amberBg } : { c: C.text3, bg: C.surface };
  const formatDate = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const filters = ['All', 'Active', 'Pending', 'Closed'];

  return (
    <PageWrapper>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
        <Box sx={{ width: 48, height: 48, borderRadius: '14px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <GavelIcon sx={{ color: '#fff', fontSize: 24 }} />
        </Box>
        <Box>
          <SectionHeader title="My Cases" />
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, mt: -2 }}>Track the status of your legal petitions</Typography>
        </Box>
      </Box>

      {/* Search + Filters */}
      <GlassCard sx={{ p: 2.5, mb: 3, mt: 3 }} hover={false} delay={0.1}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <Box sx={{ flex: 1, minWidth: 250, display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: C.surface, borderRadius: '12px', border: `1px solid ${C.glassB}`, px: 2, py: 1 }}>
            <SearchIcon sx={{ color: C.text3, fontSize: 20 }} />
            <Box component="input" placeholder="Search by Respondent Name or CNR Number..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ border: 'none', outline: 'none', bgcolor: 'transparent', fontFamily: FF, fontSize: '0.82rem', color: C.text, flex: 1, '&::placeholder': { color: C.text3 } }} />
          </Box>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {filters.map(f => (
              <Box key={f} onClick={() => setFilterStatus(f)}
                sx={{
                  px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
                  fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
                  background: filterStatus === f ? G.primary : C.surface,
                  color: filterStatus === f ? '#fff' : C.text2,
                  border: `1px solid ${filterStatus === f ? 'transparent' : C.glassB}`,
                  transition: 'all 0.2s',
                  '&:hover': { borderColor: `${C.p2}40` },
                }}>
                {f}
              </Box>
            ))}
          </Box>
        </Box>
      </GlassCard>

      {/* Cases Table */}
      <GlassCard sx={{ p: 0, overflow: 'hidden' }} hover={false} delay={0.2}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {['CNR Number', 'Case Details', 'Respondent', 'Filing Date', 'Status', 'Next Hearing', 'Actions'].map(h => (
                  <TableCell key={h} sx={tableHeaderSx} align={h === 'Actions' ? 'center' : 'left'}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredCases.length > 0 ? filteredCases.map((c, i) => (
                <TableRow key={c.id} sx={{ transition: 'background 0.2s', '&:hover': { bgcolor: C.surfaceH }, animation: `jSlideIn 0.3s ease both ${0.25 + i * 0.05}s` }}>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.78rem', fontWeight: 600, color: C.p2 }}>{c.cnr}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{c.title}</Typography>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', color: C.text3, mt: 0.3 }}>{c.type}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text }}>{c.respondent}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.78rem', color: C.text2 }}>{formatDate(c.filingDate)}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <StatusBadge label={c.status} color={statusColor(c.status).c} bg={statusColor(c.status).bg} />
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: c.nextHearing === 'N/A' ? C.text3 : C.text, fontWeight: c.nextHearing === 'N/A' ? 400 : 600 }}>
                      {c.nextHearing}
                    </Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx} align="center">
                    <Tooltip title="View Details" arrow>
                      <IconButton size="small" onClick={() => setSelectedCase(c)} sx={{ color: C.p2, mr: 0.5 }}><ViewIcon fontSize="small" /></IconButton>
                    </Tooltip>
                    <Tooltip title="Download Order" arrow>
                      <IconButton size="small" onClick={() => alert(`Downloading order for case: ${c.cnr}`)} sx={{ color: C.cyan }}><DownloadIcon fontSize="small" /></IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                  <TableCell colSpan={7} sx={{ ...tableCellSx, py: 8, textAlign: 'center', borderBottom: 'none' }}>
                    <GavelIcon sx={{ fontSize: 52, color: C.textD, mb: 2 }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', color: C.text3, fontWeight: 600 }}>No cases found</Typography>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.textD, mt: 0.5 }}>
                      {searchTerm || filterStatus !== 'All' ? 'Try adjusting your search or filter criteria' : 'You have not filed any cases yet'}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </GlassCard>

      {filteredCases.length > 0 && (
        <Box sx={{ mt: 2, textAlign: 'right' }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3 }}>
            Showing {filteredCases.length} of {cases.length} case(s)
          </Typography>
        </Box>
      )}

      {/* ─── Case Detail Overlay ─── */}
      {selectedCase && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setSelectedCase(null)}>
          <GlassCard sx={{ width: 600, maxHeight: '85vh', overflow: 'auto', p: 0, animation: 'jScaleIn 0.3s ease both' }} hover={false}
            onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <Box sx={{ p: 3, background: G.hero, position: 'relative' }}>
              <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.3)' }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '1.2rem', fontWeight: 700, color: '#fff', mb: 0.8 }}>{selectedCase.title}</Typography>
                    <Box sx={{ fontFamily: MONO, fontSize: '0.75rem', color: '#fff', bgcolor: 'rgba(255,255,255,0.2)', display: 'inline-block', px: 1.5, py: 0.4, borderRadius: '8px' }}>
                      CNR: {selectedCase.cnr}
                    </Box>
                  </Box>
                  <IconButton onClick={() => setSelectedCase(null)} sx={{ color: '#fff' }} size="small"><CloseIcon /></IconButton>
                </Box>
              </Box>
            </Box>

            {/* Body */}
            <Box sx={{ p: 3 }}>
              <GlassCard sx={{ p: 2.5, mb: 3 }} hover={false}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text, mb: 2 }}>Case Summary</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                  {[
                    { icon: <CalendarIcon sx={{ fontSize: 18 }} />, label: 'Filing Date', value: formatDate(selectedCase.filingDate), color: C.p2 },
                    { icon: <CalendarIcon sx={{ fontSize: 18 }} />, label: 'Next Hearing', value: selectedCase.nextHearing, color: C.cyan },
                    { icon: <PersonIcon sx={{ fontSize: 18 }} />, label: 'Respondent', value: selectedCase.respondent, color: C.amber },
                    { icon: <InfoIcon sx={{ fontSize: 18 }} />, label: 'Case Status', value: selectedCase.status, color: statusColor(selectedCase.status).c },
                  ].map((item, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ color: item.color }}>{item.icon}</Box>
                      <Box>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{item.label}</Typography>
                        {item.label === 'Case Status' ? (
                          <StatusBadge label={item.value} color={statusColor(selectedCase.status).c} bg={statusColor(selectedCase.status).bg} />
                        ) : (
                          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{item.value}</Typography>
                        )}
                      </Box>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ borderTop: `1px solid ${C.glassB}`, mt: 2, pt: 2 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Case Type</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{selectedCase.type}</Typography>
                </Box>
              </GlassCard>

              {/* Latest Update */}
              <GlassCard sx={{ p: 2.5, bgcolor: `${C.p2}08`, borderColor: `${C.p2}20` }} hover={false}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                  <InfoIcon sx={{ fontSize: 18, color: C.p2 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text }}>Latest Update</Typography>
                </Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, lineHeight: 1.6 }}>
                  {selectedCase.status === 'Active' && 'Notice has been issued to the respondent. Awaiting response.'}
                  {selectedCase.status === 'Pending' && 'Your petition is under review by the court registry. Admission hearing will be scheduled soon.'}
                  {selectedCase.status === 'Closed' && 'Case has been closed. Final order has been issued and is available for download.'}
                </Typography>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3, fontStyle: 'italic', mt: 1 }}>
                  Last updated: {formatDate(selectedCase.filingDate)}
                </Typography>
              </GlassCard>

              {/* Footer Actions */}
              <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
                <Box onClick={() => alert(`Downloading order for case: ${selectedCase.cnr}`)}
                  sx={{ px: 3, py: 1.2, borderRadius: '12px', border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { borderColor: C.p2, bgcolor: C.surfaceH } }}>
                  <DownloadIcon sx={{ fontSize: 18 }} /> Download Order
                </Box>
                <Box onClick={() => setSelectedCase(null)}
                  sx={{ px: 4, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 6px 20px ${C.p1}40` } }}>
                  Close
                </Box>
              </Box>
            </Box>
          </GlassCard>
        </Box>
      )}
    </PageWrapper>
  );
}
