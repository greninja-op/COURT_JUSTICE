import { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip
} from '@mui/material'
import api from '../api/axios' // Phase 6: Use API bridge

// Phase 6: Lawyer Dashboard - Connected to backend
export default function LawyerDashboard() {
  const [cases, setCases] = useState([])
  const [stats, setStats] = useState({ total_cases: 0, wins: 0, hearings_today: 0 })
  const role = localStorage.getItem('role')
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (token) {
      fetchCases()
    }
  }, [token])

  const fetchCases = async () => {
    try {
      // Phase 6: Fetch data from backend using API bridge
      const response = await api.get('/lawyer/cases')
      setCases(response.data.cases || [])
      setStats(response.data.stats || { total_cases: 0, wins: 0, hearings_today: 0 })
    } catch (error) {
      console.error('Error fetching cases:', error)
      if (error.response?.status === 401) {
        // Token expired or invalid
        localStorage.clear()
        window.location.href = '/login'
      }
    }
  }

  const getStatusColor = (status) => {
    const colors = {
      'FILED': 'info',
      'HEARING': 'warning',
      'DISPOSED': 'success',
      'CLOSED': 'default'
    }
    return colors[status] || 'default'
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          ⚖️ Lawyer Workspace
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Welcome back! Here's your case overview.
        </Typography>

        {/* Top Bar: Stats Cards (Phase 6: The Case Feed) */}
        <Grid container spacing={3} sx={{ mt: 2, mb: 4 }}>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Total Cases
                </Typography>
                <Typography variant="h3">
                  {stats.total_cases || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Wins
                </Typography>
                <Typography variant="h3" color="success.main">
                  {stats.wins || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography color="text.secondary" gutterBottom>
                  Hearings Today
                </Typography>
                <Typography variant="h3" color="warning.main">
                  {stats.hearings_today || 0}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Table: Active Cases (Phase 6: Data Fetching) */}
        <Paper elevation={3}>
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Active Cases
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Case Number</TableCell>
                    <TableCell>Client Name</TableCell>
                    <TableCell>Respondent</TableCell>
                    <TableCell>Next Hearing Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {cases.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No cases assigned yet
                      </TableCell>
                    </TableRow>
                  ) : (
                    cases.map((caseItem) => (
                      <TableRow key={caseItem.id}>
                        <TableCell>{caseItem.cnr_number}</TableCell>
                        <TableCell>{caseItem.petitioner_name}</TableCell>
                        <TableCell>{caseItem.respondent_name}</TableCell>
                        <TableCell>
                          {caseItem.next_hearing_date 
                            ? new Date(caseItem.next_hearing_date).toLocaleDateString()
                            : 'Not scheduled'}
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={caseItem.status} 
                            color={getStatusColor(caseItem.status)}
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Button size="small" variant="outlined">
                            View Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Paper>

        {/* Action Button */}
        <Box sx={{ mt: 3 }}>
          <Button variant="contained" color="primary">
            Upload Vakalatnama (Power of Attorney)
          </Button>
        </Box>
      </Box>
    </Container>
  )
}
