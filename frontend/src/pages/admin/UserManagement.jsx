import { useState, useEffect } from 'react'
import {
  Box, Typography, Table, TableHead, TableBody, TableRow, TableCell,
  IconButton, TextField, CircularProgress, Tooltip, Snackbar, Alert
} from '@mui/material'
import { Search, Visibility, Block, CheckCircle, Verified } from '@mui/icons-material'
import api from '../../api/axios'
import UserProfileModal from '../../components/UserProfileModal'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './adminTheme'

const ROLES = ['ALL', 'CIVILIAN', 'LAWYER', 'JUDGE', 'ADMIN']
const roleColor = { ADMIN: { c: C.red, bg: C.redBg }, JUDGE: { c: C.amber, bg: C.amberBg }, LAWYER: { c: C.sky, bg: C.blueBg }, CIVILIAN: { c: C.text3, bg: C.surface } }

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

export default function UserManagement() {
  const [users, setUsers] = useState([])
  const [filtered, setFiltered] = useState([])
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [profileUserId, setProfileUserId] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [toast, setToast] = useState({ open: false, msg: '', sev: 'success' })

  useEffect(() => { fetchUsers() }, [])

  useEffect(() => {
    const q = search.toLowerCase()
    setFiltered(users.filter(u => {
      const matchesSearch = u.full_name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q) || u.role?.toLowerCase().includes(q)
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter
      return matchesSearch && matchesRole
    }))
  }, [search, roleFilter, users])

  const fetchUsers = async () => {
    try { setLoading(true); const r = await api.get('/admin/users'); setUsers(r.data.users || []); setFiltered(r.data.users || []) }
    catch { setToast({ open: true, msg: 'Failed to fetch users', sev: 'error' }) }
    finally { setLoading(false) }
  }

  const handleToggle = async (id, verified) => {
    try { await api.patch(`/admin/users/${id}/status`, { is_verified: !verified }); fetchUsers() }
    catch { setToast({ open: true, msg: 'Failed to update status', sev: 'error' }) }
  }

  return (
    <Box>
      <SectionHeader label="Administration" title="User Management" />

      {/* Search & Filter */}
      <GlassCard sx={{ p: 2, mb: 2 }} delay={0.1} hover={false}>
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 1.5 }}>
          <Search sx={{ fontSize: 18, color: C.text3 }} />
          <TextField fullWidth size="small" placeholder="Search by name, email, or role…" value={search} onChange={e => setSearch(e.target.value)} sx={inputSx} />
        </Box>
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          {ROLES.map(r => (
            <Box key={r} onClick={() => setRoleFilter(r)} sx={{
              px: 1.5, py: 0.5, borderRadius: '8px', cursor: 'pointer',
              bgcolor: roleFilter === r ? C.violetBg : 'transparent',
              border: roleFilter === r ? `1px solid ${C.p2}40` : '1px solid transparent',
              transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
            }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', fontWeight: 600, color: roleFilter === r ? C.p2 : C.text3 }}>{r}</Typography>
            </Box>
          ))}
        </Box>
      </GlassCard>

      {/* Table */}
      <GlassCard sx={{ p: 0 }} delay={0.15} hover={false}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress size={24} sx={{ color: C.p2 }} /></Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                {['ID', 'Name', 'Email', 'Role', 'Phone', 'Verified', 'Joined', ''].map(h => (
                  <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow><TableCell colSpan={8} sx={{ ...tableCellSx, textAlign: 'center', color: C.text3 }}>No users found</TableCell></TableRow>
              ) : filtered.map(u => {
                const rc = roleColor[u.role] || roleColor.CIVILIAN
                return (
                  <TableRow key={u.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                    <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text3 }}>#{u.id}</Typography></TableCell>
                    <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{u.full_name || '—'}</Typography></TableCell>
                    <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>{u.email}</Typography></TableCell>
                    <TableCell sx={tableCellSx}><StatusBadge label={u.role} color={rc.c} bg={rc.bg} /></TableCell>
                    <TableCell sx={tableCellSx}><Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text3 }}>{u.phone || '—'}</Typography></TableCell>
                    <TableCell sx={tableCellSx}>
                      {u.is_verified
                        ? <StatusBadge label="Verified" color={C.green} bg={C.greenBg} />
                        : <StatusBadge label="Pending" color={C.amber} bg={C.amberBg} />
                      }
                    </TableCell>
                    <TableCell sx={tableCellSx}>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>
                        {u.created_at ? new Date(u.created_at).toLocaleDateString('en-IN') : '—'}
                      </Typography>
                    </TableCell>
                    <TableCell sx={tableCellSx}>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title="View Profile">
                          <IconButton size="small" onClick={() => { setProfileUserId(u.id); setProfileOpen(true) }} sx={{ color: C.p2 }}>
                            <Visibility sx={{ fontSize: 16 }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={u.is_verified ? 'Deactivate' : 'Activate'}>
                          <IconButton size="small" onClick={() => handleToggle(u.id, u.is_verified)} sx={{ color: u.is_verified ? C.red : C.green }}>
                            {u.is_verified ? <Block sx={{ fontSize: 16 }} /> : <CheckCircle sx={{ fontSize: 16 }} />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </GlassCard>

      <UserProfileModal open={profileOpen} userId={profileUserId} onClose={() => setProfileOpen(false)} onRefresh={fetchUsers} />
      <Snackbar open={toast.open} autoHideDuration={2500} onClose={() => setToast({ ...toast, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={toast.sev} sx={{ fontFamily: FF }}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  )
}
