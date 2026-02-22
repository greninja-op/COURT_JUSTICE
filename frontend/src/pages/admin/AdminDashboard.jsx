import { useState, useEffect } from 'react'
import {
  Grid, Card, CardContent, Typography, Box, Paper, Button,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, Alert, CircularProgress, Divider, Switch, TextField,
  InputAdornment, Tabs, Tab, Skeleton, IconButton, Tooltip
} from '@mui/material'
import {
  People as PeopleIcon,
  Gavel as GavelIcon,
  Description as DocumentIcon,
  Storage as StorageIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon,
  Visibility as ViewIcon,
  Warning as WarningIcon,
  CheckCircle as CheckIcon,
  Cancel as CancelIcon,
  History as HistoryIcon
} from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [usersLoading, setUsersLoading] = useState(false)
  const [logsLoading, setLogsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [activeTab, setActiveTab] = useState(0)

  useEffect(() => {
    fetchStats()
    fetchUsers()
    fetchAuditLogs()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await api.get('/admin/stats')
      setStats(response.data.stats)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      setUsersLoading(true)
      const params = {}
      if (roleFilter !== 'ALL') params.role = roleFilter
      if (searchTerm) params.search = searchTerm
      
      const response = await api.get('/admin/users', { params })
      setUsers(response.data.users)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setUsersLoading(false)
    }
  }

  const fetchAuditLogs = async () => {
    try {
      setLogsLoading(true)
      const response = await api.get('/admin/audit-logs', {
        params: { limit: 50 }
      })
      setAuditLogs(response.data.logs)
    } catch (error) {
      console.error('Error fetching audit logs:', error)
    } finally {
      setLogsLoading(false)
    }
  }

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      await api.patch(`/admin/users/${userId}/status`, {
        is_verified: !currentStatus
      })
      
      // Update local state
      setUsers(prev => prev.map(user => 
        user.id === userId ? { ...user, is_verified: !currentStatus } : user
      ))
      
      // Refresh stats
      fetchStats()
    } catch (error) {
      console.error('Error toggling user status:', error)
      alert('Failed to update user status')
    }
  }

  const handleSearch = () => {
    fetchUsers()
  }

  const handleRoleFilterChange = (role) => {
    setRoleFilter(role)
    setTimeout(() => fetchUsers(), 100)
  }

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'ADMIN': return 'error'
      case 'JUDGE': return 'secondary'
      case 'LAWYER': return 'primary'
      case 'CIVILIAN': return 'default'
      default: return 'default' // Safe fallback for unknown roles
    }
  }

  const getActionColor = (action) => {
    if (action?.includes('VERIFIED') || action?.includes('ACTIVATED')) return 'success'
    if (action?.includes('REJECTED') || action?.includes('DEACTIVATED')) return 'error'
    return 'default'
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Debug logging before render
  console.log('Admin Users Data:', users)
  console.log('Audit Logs Data:', auditLogs)
  console.log('Stats Data:', stats)

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ color: '#1e40af', fontWeight: 700 }}>
            System Command Center
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Platform administration, user management, and system monitoring
          </Typography>
        </Box>
        <IconButton onClick={() => { fetchStats(); fetchUsers(); fetchAuditLogs(); }} color="primary">
          <RefreshIcon />
        </IconButton>
      </Box>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Users */}
        <Grid item xs={12} md={3}>
          <Card elevation={2} sx={{ 
            bgcolor: '#eff6ff', 
            border: '2px solid #3b82f6',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'translateY(-4px)' }
          }}>
            <CardContent sx={{ p: 3 }}>
              {loading ? (
                <Skeleton variant="rectangular" height={140} />
              ) : (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48 }}>
                      <PeopleIcon sx={{ fontSize: 40, color: '#3b82f6' }} />
                    </Box>
                    <Typography variant="h3" fontWeight="bold" color="#1e40af">
                      {stats?.users?.total || 0}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle1" fontWeight="600" color="#1e40af">
                    Total Users
                  </Typography>
                  <Divider sx={{ my: 1.5 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Civilians: {stats?.users?.civilian || 0}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Lawyers: {stats?.users?.lawyer || 0}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      Judges: {stats?.users?.judge || 0}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Admins: {stats?.users?.admin || 0}
                    </Typography>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Pending Lawyers */}
        <Grid item xs={12} md={3}>
          <Card elevation={2} sx={{ 
            bgcolor: '#fef3c7', 
            border: '2px solid #f59e0b',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'translateY(-4px)' },
            cursor: 'pointer'
          }}
          onClick={() => navigate('/admin/pending-lawyers')}
          >
            <CardContent sx={{ p: 3 }}>
              {loading ? (
                <Skeleton variant="rectangular" height={140} />
              ) : (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48 }}>
                      <WarningIcon sx={{ fontSize: 40, color: '#f59e0b' }} />
                    </Box>
                    <Typography variant="h3" fontWeight="bold" color="#b45309">
                      {stats?.users?.pendingLawyers || 0}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle1" fontWeight="600" color="#b45309">
                    Pending Verifications
                  </Typography>
                  <Divider sx={{ my: 1.5 }} />
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      Verified: {stats?.users?.verifiedLawyers || 0}
                    </Typography>
                    <Button size="small" variant="text" sx={{ fontSize: '0.7rem' }}>
                      Review →
                    </Button>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Case Volume */}
        <Grid item xs={12} md={3}>
          <Card elevation={2} sx={{ 
            bgcolor: '#f0fdf4', 
            border: '2px solid #10b981',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'translateY(-4px)' }
          }}>
            <CardContent sx={{ p: 3 }}>
              {loading ? (
                <Skeleton variant="rectangular" height={140} />
              ) : (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48 }}>
                      <GavelIcon sx={{ fontSize: 40, color: '#10b981' }} />
                    </Box>
                    <Typography variant="h3" fontWeight="bold" color="#047857">
                      {stats?.cases?.total || 0}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle1" fontWeight="600" color="#047857">
                    Total Cases
                  </Typography>
                  <Divider sx={{ my: 1.5 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Filed: {stats?.cases?.filed || 0}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Hearing: {stats?.cases?.hearing || 0}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="caption" color="text.secondary">
                      Disposed: {stats?.cases?.disposed || 0}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Closed: {stats?.cases?.closed || 0}
                    </Typography>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* System Storage */}
        <Grid item xs={12} md={3}>
          <Card elevation={2} sx={{ 
            bgcolor: '#f5f3ff', 
            border: '2px solid #8b5cf6',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'translateY(-4px)' }
          }}>
            <CardContent sx={{ p: 3 }}>
              {loading ? (
                <Skeleton variant="rectangular" height={140} />
              ) : (
                <>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 48, height: 48 }}>
                      <StorageIcon sx={{ fontSize: 40, color: '#8b5cf6' }} />
                    </Box>
                    <Typography variant="h3" fontWeight="bold" color="#6d28d9">
                      {stats?.storage?.totalDocuments || 0}
                    </Typography>
                  </Box>
                  <Typography variant="subtitle1" fontWeight="600" color="#6d28d9">
                    Documents Stored
                  </Typography>
                  <Divider sx={{ my: 1.5 }} />
                  <Typography variant="caption" color="text.secondary">
                    Evidence files in MinIO
                  </Typography>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs for User Management and Audit Logs */}
      <Paper elevation={3} sx={{ mb: 4 }}>
        <Tabs 
          value={activeTab} 
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: '#f8fafc' }}
        >
          <Tab label="User Management" icon={<PeopleIcon />} iconPosition="start" />
          <Tab label="Audit Stream" icon={<HistoryIcon />} iconPosition="start" />
        </Tabs>

        {/* User Management Tab */}
        {activeTab === 0 && (
          <Box sx={{ p: 3 }}>
            {/* Search and Filter */}
            <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
              <TextField
                size="small"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                sx={{ flexGrow: 1 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <Button variant="contained" onClick={handleSearch}>
                Search
              </Button>
            </Box>

            {/* Role Filter Chips */}
            <Box sx={{ mb: 3, display: 'flex', gap: 1 }}>
              {['ALL', 'CIVILIAN', 'LAWYER', 'JUDGE', 'ADMIN'].map((role) => (
                <Chip
                  key={role}
                  label={role}
                  onClick={() => handleRoleFilterChange(role)}
                  color={roleFilter === role ? 'primary' : 'default'}
                  variant={roleFilter === role ? 'filled' : 'outlined'}
                />
              ))}
            </Box>

            {/* Users Table */}
            {usersLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f1f5f9' }}>
                      <TableCell><strong>Name</strong></TableCell>
                      <TableCell><strong>Email</strong></TableCell>
                      <TableCell><strong>Role</strong></TableCell>
                      <TableCell><strong>Phone</strong></TableCell>
                      <TableCell><strong>Employee ID</strong></TableCell>
                      <TableCell><strong>Bar Council ID</strong></TableCell>
                      <TableCell align="center"><strong>Status</strong></TableCell>
                      <TableCell align="center"><strong>Actions</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {!users || users.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} align="center">
                          <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                            No users found
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      users?.map((user) => (
                        <TableRow key={user?.id || Math.random()} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight="600">
                              {user?.full_name || 'N/A'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {user?.email || 'N/A'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={user?.role || 'N/A'} 
                              size="small" 
                              color={getRoleBadgeColor(user?.role)}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {user?.phone || '—'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {user?.employee_id || '—'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            {user?.bar_council_id ? (
                              <Chip 
                                label={user.bar_council_id} 
                                size="small" 
                                variant="outlined"
                              />
                            ) : (
                              <Typography variant="body2" color="text.secondary">
                                —
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell align="center">
                            <Tooltip title={user?.is_verified ? 'Active' : 'Inactive'}>
                              <Switch
                                checked={user?.is_verified || false}
                                onChange={() => handleToggleUserStatus(user?.id, user?.is_verified)}
                                color="success"
                              />
                            </Tooltip>
                          </TableCell>
                          <TableCell align="center">
                            <Tooltip title="View Profile">
                              <IconButton size="small" color="primary">
                                <ViewIcon />
                              </IconButton>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 1 && (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ color: '#475569', fontWeight: 600 }}>
              Recent System Activity
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Latest 50 audit log entries
            </Typography>

            {logsLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : (
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#f1f5f9' }}>
                      <TableCell><strong>Timestamp</strong></TableCell>
                      <TableCell><strong>User</strong></TableCell>
                      <TableCell><strong>Role</strong></TableCell>
                      <TableCell><strong>Action</strong></TableCell>
                      <TableCell><strong>Entity</strong></TableCell>
                      <TableCell><strong>IP Address</strong></TableCell>
                      <TableCell><strong>Details</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {!auditLogs || auditLogs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} align="center">
                          <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                            No audit logs found
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      auditLogs?.map((log) => (
                        <TableRow key={log?.id || Math.random()} hover>
                          <TableCell>
                            <Typography variant="caption">
                              {formatDate(log?.created_at)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="500">
                              {log?.user_name || 'System'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {log?.user_email || 'N/A'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={log?.user_role || 'SYSTEM'} 
                              size="small" 
                              color={getRoleBadgeColor(log?.user_role)}
                            />
                          </TableCell>
                          <TableCell>
                            <Chip 
                              label={log?.action || 'N/A'} 
                              size="small" 
                              color={getActionColor(log?.action)}
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption">
                              {log?.entity_type || 'N/A'}
                              {log?.entity_id && ` #${log.entity_id}`}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption" sx={{ fontFamily: 'monospace' }}>
                              {log?.ip_address || 'N/A'}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Tooltip title={log?.details ? JSON.stringify(log.details, null, 2) : 'No details'}>
                              <Typography 
                                variant="caption" 
                                sx={{ 
                                  maxWidth: 200, 
                                  overflow: 'hidden', 
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  display: 'block'
                                }}
                              >
                                {log?.details ? JSON.stringify(log.details) : 'N/A'}
                              </Typography>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        )}
      </Paper>
    </Box>
  )
}
