import { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, Table, TableHead, TableBody, TableRow, TableCell,
  Switch, IconButton, TextField, CircularProgress, Tooltip
} from '@mui/material'
import {
  People, Gavel, Description, Storage, Refresh, Visibility,
  Warning, CheckCircle, TrendingUp
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios'
import UserProfileModal from '../../components/UserProfileModal'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './adminTheme'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState(0)
  const [profileUserId, setProfileUserId] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)

  useEffect(() => { fetchStats(); fetchUsers(); fetchAuditLogs() }, [])

  const fetchStats = async () => {
    try { setLoading(true); const r = await api.get('/admin/stats'); setStats(r.data.stats) }
    catch (e) { console.error('Error fetching stats:', e) }
    finally { setLoading(false) }
  }
  const fetchUsers = async () => {
    try { const r = await api.get('/admin/users'); setUsers(r.data.users || []) }
    catch (e) { console.error('Error fetching users:', e) }
  }
  const fetchAuditLogs = async () => {
    try { const r = await api.get('/admin/audit-logs', { params: { limit: 50 } }); setAuditLogs(r.data.logs || []) }
    catch (e) { console.error('Error fetching audit logs:', e) }
  }
  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      await api.patch(`/admin/users/${userId}/status`, { is_verified: !currentStatus })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, is_verified: !currentStatus } : u))
      fetchStats()
    } catch { /* ignore */ }
  }

  const getRoleBadge = (role) => {
    const map = { ADMIN: { c: C.red, bg: C.redBg }, JUDGE: { c: C.amber, bg: C.amberBg }, LAWYER: { c: C.sky, bg: C.blueBg }, CIVILIAN: { c: C.text3, bg: C.surface } }
    const m = map[role] || map.CIVILIAN
    return <StatusBadge label={role} color={m.c} bg={m.bg} />
  }
  const getActionBadge = (action) => {
    if (action?.includes('VERIFIED') || action?.includes('ACTIVATED')) return { c: C.green, bg: C.greenBg }
    if (action?.includes('REJECTED') || action?.includes('DEACTIVATED')) return { c: C.red, bg: C.redBg }
    return { c: C.text3, bg: C.surface }
  }
  const fmtDate = (d) => d ? new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'N/A'

  const statCards = [
    { icon: <People sx={{ fontSize: 22 }} />, label: 'Total Users', value: stats?.users?.total || 0, sub: `Civilians ${stats?.users?.civilian || 0} • Lawyers ${stats?.users?.lawyer || 0}`, gradient: G.primary },
    { icon: <Warning sx={{ fontSize: 22 }} />, label: 'Pending Verifications', value: stats?.users?.pendingLawyers || 0, sub: `Verified: ${stats?.users?.verifiedLawyers || 0}`, gradient: G.warm, click: () => navigate('/admin/pending-lawyers') },
    { icon: <Gavel sx={{ fontSize: 22 }} />, label: 'Total Cases', value: stats?.cases?.total || 0, sub: `Filed ${stats?.cases?.filed || 0} • Hearing ${stats?.cases?.hearing || 0}`, gradient: G.cool },
    { icon: <Storage sx={{ fontSize: 22 }} />, label: 'Documents', value: stats?.storage?.totalDocuments || 0, sub: 'Evidence files in MinIO', gradient: G.danger },
  ]

  const TABS = ['User Management', 'Audit Stream']

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
        <SectionHeader label="Administration" title="System Command Center" />
        <Box onClick={() => { fetchStats(); fetchUsers(); fetchAuditLogs() }} sx={{
          px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
          background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
          transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' },
        }}>
          <Refresh sx={{ fontSize: 16, color: '#fff' }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Refresh</Typography>
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
        {statCards.map((s, i) => (
          <Grid item xs={6} md={3} key={i}>
            <GlassCard sx={{ p: 2, cursor: s.click ? 'pointer' : 'default' }} delay={0.1 + i * 0.05} onClick={s.click}>
              {loading ? <CircularProgress size={20} sx={{ color: C.p2 }} /> : (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ width: 36, height: 36, borderRadius: '10px', background: s.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Box sx={{ color: '#fff' }}>{s.icon}</Box>
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '1.4rem', fontWeight: 800, color: C.text }}>{s.value}</Typography>
                  </Box>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>{s.label}</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, mt: 0.3 }}>{s.sub}</Typography>
                </>
              )}
            </GlassCard>
          </Grid>
        ))}
      </Grid>

      {/* Tabs */}
      <Box sx={{ display: 'flex', gap: 0.5, mb: 2 }}>
        {TABS.map((t, i) => (
          <Box key={t} onClick={() => setActiveTab(i)} sx={{
            px: 1.8, py: 0.7, borderRadius: '10px', cursor: 'pointer',
            bgcolor: activeTab === i ? C.violetBg : 'transparent',
            border: activeTab === i ? `1px solid ${C.p2}40` : '1px solid transparent',
            transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
          }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: activeTab === i ? C.p2 : C.text3 }}>{t}</Typography>
          </Box>
        ))}
      </Box>

      {/* Users Tab */}
      {activeTab === 0 && (
        <GlassCard sx={{ p: 0 }} delay={0.15} hover={false}>
          <Table>
            <TableHead>
              <TableRow>
                {['Name', 'Email', 'Role', 'Phone', 'Status', ''].map(h => (
                  <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length === 0 ? (
                <TableRow><TableCell colSpan={6} sx={{ ...tableCellSx, textAlign: 'center', color: C.text3 }}>No users found</TableCell></TableRow>
              ) : users.map(u => (
                <TableRow key={u.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{u.full_name || 'N/A'}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>{u.email}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>{getRoleBadge(u.role)}</TableCell>
                  <TableCell sx={tableCellSx}>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text3 }}>{u.phone || '—'}</Typography>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <Tooltip title={u.is_verified ? 'Active' : 'Inactive'}>
                      <Switch checked={u.is_verified || false} onChange={() => handleToggleUserStatus(u.id, u.is_verified)}
                        sx={{ '& .MuiSwitch-switchBase.Mui-checked': { color: C.p2 }, '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: C.p2 } }} />
                    </Tooltip>
                  </TableCell>
                  <TableCell sx={tableCellSx}>
                    <IconButton onClick={() => { setProfileUserId(u.id); setProfileOpen(true) }} sx={{ color: C.p2 }}>
                      <Visibility sx={{ fontSize: 16 }} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </GlassCard>
      )}

      {/* Audit Tab */}
      {activeTab === 1 && (
        <GlassCard sx={{ p: 0 }} delay={0.15} hover={false}>
          <Table>
            <TableHead>
              <TableRow>
                {['Timestamp', 'User', 'Role', 'Action', 'Entity', 'IP'].map(h => (
                  <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {auditLogs.length === 0 ? (
                <TableRow><TableCell colSpan={6} sx={{ ...tableCellSx, textAlign: 'center', color: C.text3 }}>No audit logs</TableCell></TableRow>
              ) : auditLogs.map(log => {
                const ab = getActionBadge(log.action)
                return (
                  <TableRow key={log.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                    <TableCell sx={tableCellSx}>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{fmtDate(log.created_at)}</Typography>
                    </TableCell>
                    <TableCell sx={tableCellSx}>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>{log.user_name || 'System'}</Typography>
                    </TableCell>
                    <TableCell sx={tableCellSx}>{getRoleBadge(log.user_role || 'SYSTEM')}</TableCell>
                    <TableCell sx={tableCellSx}><StatusBadge label={log.action || 'N/A'} color={ab.c} bg={ab.bg} /></TableCell>
                    <TableCell sx={tableCellSx}>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{log.entity_type || 'N/A'}{log.entity_id ? ` #${log.entity_id}` : ''}</Typography>
                    </TableCell>
                    <TableCell sx={tableCellSx}>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{log.ip_address || 'N/A'}</Typography>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </GlassCard>
      )}

      <UserProfileModal open={profileOpen} userId={profileUserId} onClose={() => setProfileOpen(false)} onRefresh={() => { fetchUsers(); fetchStats() }} />
    </Box>
  )
}
