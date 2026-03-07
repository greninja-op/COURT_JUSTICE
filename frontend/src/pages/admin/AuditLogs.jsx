import { useState, useEffect } from 'react'
import {
  Box, Typography, Table, TableHead, TableBody, TableRow, TableCell, TextField
} from '@mui/material'
import { Search } from '@mui/icons-material'
import api from '../../api/axios'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './adminTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

export default function AuditLogs() {
  const [logs, setLogs] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchLogs() }, [])
  useEffect(() => {
    if (!search) { setFiltered(logs); return }
    const q = search.toLowerCase()
    setFiltered(logs.filter(l => l.action?.toLowerCase().includes(q) || l.user_name?.toLowerCase().includes(q) || l.target_id?.toString().includes(q)))
  }, [search, logs])

  const fetchLogs = async () => {
    try { const r = await api.get('/admin/audit-logs'); setLogs(r.data.logs || []); setFiltered(r.data.logs || []) }
    catch { /* ignore */ }
    finally { setLoading(false) }
  }

  const actionColor = (a) => {
    if (a?.includes('CREATE') || a?.includes('UPLOAD')) return { c: C.green, bg: C.greenBg }
    if (a?.includes('UPDATE') || a?.includes('MODIFY')) return { c: C.amber, bg: C.amberBg }
    if (a?.includes('DELETE') || a?.includes('REMOVE')) return { c: C.red, bg: C.redBg }
    return { c: C.text3, bg: C.surface }
  }

  return (
    <Box>
      <SectionHeader label="Security" title="Audit Logs" />

      {/* Search */}
      <GlassCard sx={{ p: 2, mb: 2 }} delay={0.1} hover={false}>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <Search sx={{ fontSize: 18, color: C.text3 }} />
          <TextField fullWidth size="small" placeholder="Search by action, user, or case ID…" value={search} onChange={e => setSearch(e.target.value)} sx={inputSx} />
        </Box>
      </GlassCard>

      {/* Table */}
      <GlassCard sx={{ p: 0 }} delay={0.15} hover={false}>
        <Table>
          <TableHead>
            <TableRow>
              {['Timestamp', 'User', 'Role', 'Action', 'Target', 'IP Address'].map(h => (
                <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow><TableCell colSpan={6} sx={{ ...tableCellSx, textAlign: 'center', color: C.text3 }}>Loading…</TableCell></TableRow>
            ) : filtered.length === 0 ? (
              <TableRow><TableCell colSpan={6} sx={{ ...tableCellSx, textAlign: 'center', color: C.text3, py: 4 }}>
                {search ? 'No logs matching your search' : 'No audit logs yet'}
              </TableCell></TableRow>
            ) : filtered.map(l => {
              const ac = actionColor(l.action)
              return (
                <TableRow key={l.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>
                      {l.timestamp ? new Date(l.timestamp).toLocaleString() : 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>{l.user_name || 'Unknown'}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <StatusBadge label={l.user_role || 'SYSTEM'} color={C.text3} bg={C.surface} />
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <StatusBadge label={l.action} color={ac.c} bg={ac.bg} />
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{l.target_id || 'N/A'}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{l.ip_address || 'N/A'}</Typography>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </GlassCard>
    </Box>
  )
}
