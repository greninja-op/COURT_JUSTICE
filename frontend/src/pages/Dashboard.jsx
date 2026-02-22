import { useState, useEffect } from 'react'
import { 
  Container, Typography, Box, Button, Grid, Card, CardContent,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Chip
} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

export default function Dashboard() {
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchMyCases()
  }, [])

  const fetchMyCases = async () => {
    try {
      const response = await api.get('/cases/my-cases')
      setCases(response.data.cases || [])
    } catch (error) {
      console.error('Error fetching cases:', error)
    } finally {
      setLoading(false)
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
          👤 Civilian Dashboard
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Manage your cases and track their progress
        </Typography>

        {/* Quick Actions */}
        <Grid container spacing={3} sx={{ mt: 2, mb: 4 }}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  📝 File a New Case
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Start a new lawsuit by filing your petition
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={() => navigate('/case/file')}
                  fullWidth
                >
                  File Case
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  📊 Case Statistics
                </Typography>
                <Typography variant="h3" color="primary">
                  {cases.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Cases Filed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* My Cases Table */}
        <Paper elevation={3}>
          <Box sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              My Filed Cases
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>CNR Number</TableCell>
                    <TableCell>Case Type</TableCell>
                    <TableCell>Respondent</TableCell>
                    <TableCell>Filing Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        Loading...
                      </TableCell>
                    </TableRow>
                  ) : cases.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        <Box sx={{ py: 4 }}>
                          <Typography variant="body1" color="text.secondary" gutterBottom>
                            No cases filed yet
                          </Typography>
                          <Button 
                            variant="contained" 
                            onClick={() => navigate('/case/file')}
                            sx={{ mt: 2 }}
                          >
                            File Your First Case
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ) : (
                    cases.map((caseItem) => (
                      <TableRow key={caseItem.id}>
                        <TableCell>{caseItem.cnr_number}</TableCell>
                        <TableCell>{caseItem.case_type}</TableCell>
                        <TableCell>{caseItem.respondent_name}</TableCell>
                        <TableCell>
                          {new Date(caseItem.filing_date).toLocaleDateString()}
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
      </Box>
    </Container>
  )
}
