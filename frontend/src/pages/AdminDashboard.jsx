import { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  Box,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip
} from '@mui/material'
import axios from 'axios'

// 5. Admin Panel: "System Control" - As per spec
export default function AdminDashboard() {
  const [tabValue, setTabValue] = useState(0)
  const [users, setUsers] = useState([])
  const [pendingLawyers, setPendingLawyers] = useState([])

  useEffect(() => {
    fetchUsers()
    fetchPendingLawyers()
  }, [])

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('http://localhost:3000/api/admin/users', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setUsers(response.data.users)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  const fetchPendingLawyers = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('http://localhost:3000/api/admin/pending-lawyers', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setPendingLawyers(response.data.pending_lawyers)
    } catch (error) {
      console.error('Error fetching pending lawyers:', error)
    }
  }

  const handleVerifyLawyer = async (lawyerId, status) => {
    try {
      const token = localStorage.getItem('token')
      await axios.post('http://localhost:3000/api/admin/verify-lawyer', {
        lawyer_user_id: lawyerId,
        status: status
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      alert(`Lawyer ${status === 'VERIFIED' ? 'approved' : 'rejected'} successfully`)
      fetchPendingLawyers()
      fetchUsers()
    } catch (error) {
      alert('Error: ' + (error.response?.data?.error || 'Unknown error'))
    }
  }

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      const token = localStorage.getItem('token')
      await axios.post('http://localhost:3000/api/admin/toggle-user-status', {
        user_id: userId,
        is_verified: !currentStatus
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      alert('User status updated successfully')
      fetchUsers()
    } catch (error) {
      alert('Error: ' + (error.response?.data?.error || 'Unknown error'))
    }
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Admin Panel - System Control
        </Typography>

        <Paper elevation={3} sx={{ mt: 3 }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label="User Management" />
            <Tab label="Pending Approvals" />
          </Tabs>

          {/* User Management Table */}
          {tabValue === 0 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                All Users
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Registered</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.full_name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Chip label={user.role} size="small" />
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={user.is_verified ? 'Active' : 'Inactive'} 
                            color={user.is_verified ? 'success' : 'default'}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          {new Date(user.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Button 
                            size="small" 
                            variant="outlined"
                            color={user.is_verified ? 'error' : 'success'}
                            onClick={() => handleToggleUserStatus(user.id, user.is_verified)}
                          >
                            {user.is_verified ? 'Ban' : 'Activate'}
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Approvals Tab: Pending Lawyer registrations */}
          {tabValue === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Pending Lawyer Approvals
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Phone</TableCell>
                      <TableCell>Bar Council ID</TableCell>
                      <TableCell>Applied On</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pendingLawyers.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} align="center">
                          No pending approvals
                        </TableCell>
                      </TableRow>
                    ) : (
                      pendingLawyers.map((lawyer) => (
                        <TableRow key={lawyer.id}>
                          <TableCell>{lawyer.full_name}</TableCell>
                          <TableCell>{lawyer.email}</TableCell>
                          <TableCell>{lawyer.phone}</TableCell>
                          <TableCell>{lawyer.bar_council_id || 'N/A'}</TableCell>
                          <TableCell>
                            {new Date(lawyer.created_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Button 
                              size="small" 
                              variant="contained" 
                              color="success"
                              onClick={() => handleVerifyLawyer(lawyer.id, 'VERIFIED')}
                              sx={{ mr: 1 }}
                            >
                              APPROVE
                            </Button>
                            <Button 
                              size="small" 
                              variant="outlined" 
                              color="error"
                              onClick={() => handleVerifyLawyer(lawyer.id, 'REJECTED')}
                            >
                              REJECT
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </Paper>
      </Box>
    </Container>
  )
}
