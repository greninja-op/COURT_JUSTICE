import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Grid, Card, CardContent, Typography, Box, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Chip, Button, Fab
} from '@mui/material'
import {
  Gavel as GavelIcon,
  EmojiEvents as WinIcon,
  Schedule as ScheduleIcon,
  Add as AddIcon,
  CheckCircle as AcceptIcon,
  Cancel as RejectIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material'

// Mock Lawyer Data
const mockLawyerData = {
  lawyerName: "Adv. Rahul Nair",
  stats: {
    activeCases: 15,
    winsThisMonth: 4,
    pendingHearings: 8
  },
  todayHearings: [
    { 
      id: 1, 
      time: "10:30 AM", 
      court: "Court Hall 4", 
      caseNo: "WP(C) 1234/2025", 
      client: "Green Earth NGO", 
      status: "Admission" 
    },
    { 
      id: 2, 
      time: "02:15 PM", 
      court: "Court Hall 2", 
      caseNo: "BA 567/2025", 
      client: "John Doe", 
      status: "Bail Hearing" 
    }
  ],
  clientRequests: [
    { 
      id: 101, 
      name: "Amit Kumar", 
      type: "Property Dispute", 
      message: "Need help with land grabbing case.", 
      date: "2 hrs ago" 
    },
    { 
      id: 102, 
      name: "Priya Raj", 
      type: "Divorce Petition", 
      message: "Seeking mutual consent divorce.", 
      date: "5 hrs ago" 
    }
  ]
}

export default function LawyerDashboard() {
  const navigate = useNavigate()
  const [clientRequests, setClientRequests] = useState(mockLawyerData.clientRequests)

  const handleAcceptCase = (requestId) => {
    alert(`Case request ${requestId} accepted!`)
    console.log('Accepting case:', requestId)
    setClientRequests(clientRequests.filter(req => req.id !== requestId))
  }

  const handleRejectCase = (requestId) => {
    alert(`Case request ${requestId} rejected`)
    console.log('Rejecting case:', requestId)
    setClientRequests(clientRequests.filter(req => req.id !== requestId))
  }

  const handleFileNewPetition = () => {
    navigate('/lawyer/file-case')
  }

  return (
    <Box sx={{ position: 'relative' }}>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ color: 'warning.main', fontWeight: 600 }}>
          Lawyer's Command Center
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome, {mockLawyerData.lawyerName}
        </Typography>
      </Box>

      {/* Top Section: Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ bgcolor: 'warning.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h3" fontWeight="bold">
                    {mockLawyerData.stats.activeCases}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Active Cases
                  </Typography>
                </Box>
                <GavelIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ bgcolor: 'success.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h3" fontWeight="bold">
                    {mockLawyerData.stats.winsThisMonth}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Wins This Month
                  </Typography>
                </Box>
                <WinIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ bgcolor: 'info.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h3" fontWeight="bold">
                    {mockLawyerData.stats.pendingHearings}
                  </Typography>
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Hearings Today
                  </Typography>
                </Box>
                <ScheduleIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Grid: 2 Columns */}
      <Grid container spacing={3}>
        {/* Left Column: My Schedule */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, minHeight: 500 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: 'warning.main' }}>
              <ScheduleIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
              Today's Cause List
            </Typography>
            <Typography variant="caption" color="text.secondary" gutterBottom sx={{ display: 'block', mb: 2 }}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Typography>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.100' }}>
                    <TableCell><strong>Time</strong></TableCell>
                    <TableCell><strong>Court Hall</strong></TableCell>
                    <TableCell><strong>Client</strong></TableCell>
                    <TableCell><strong>Case No</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockLawyerData.todayHearings.map((hearing) => (
                    <TableRow key={hearing.id} hover>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <TimeIcon sx={{ mr: 0.5, fontSize: 18, color: 'text.secondary' }} />
                          <Typography variant="body2" fontWeight="bold">
                            {hearing.time}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {hearing.court}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="bold">
                          {hearing.client}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="warning.main" fontWeight="bold">
                          {hearing.caseNo}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={hearing.status} 
                          size="small" 
                          color={hearing.status === 'Admission' ? 'primary' : 'warning'}
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Right Column: Business Growth */}
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, minHeight: 500 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: 'success.main' }}>
              <GavelIcon sx={{ verticalAlign: 'middle', mr: 1 }} />
              New Client Requests
            </Typography>
            <Typography variant="caption" color="text.secondary" gutterBottom sx={{ display: 'block', mb: 2 }}>
              Potential clients seeking legal representation
            </Typography>

            {clientRequests.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 8, color: 'text.secondary' }}>
                <GavelIcon sx={{ fontSize: 60, opacity: 0.3, mb: 2 }} />
                <Typography variant="body1">
                  No pending client requests
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {clientRequests.map((request) => (
                  <Card key={request.id} variant="outlined" sx={{ bgcolor: 'grey.50' }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                        <Box>
                          <Typography variant="h6" fontWeight="bold">
                            {request.name}
                          </Typography>
                          <Chip 
                            label={request.type} 
                            size="small" 
                            color="primary" 
                            sx={{ mt: 0.5 }}
                          />
                        </Box>
                        <Typography variant="caption" color="text.secondary">
                          {request.date}
                        </Typography>
                      </Box>

                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {request.message}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button
                          variant="contained"
                          color="success"
                          size="small"
                          startIcon={<AcceptIcon />}
                          onClick={() => handleAcceptCase(request.id)}
                          sx={{ flex: 1 }}
                        >
                          Accept Case
                        </Button>
                        <Button
                          variant="outlined"
                          color="error"
                          size="small"
                          startIcon={<RejectIcon />}
                          onClick={() => handleRejectCase(request.id)}
                          sx={{ flex: 1 }}
                        >
                          Reject
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="file new petition"
        onClick={handleFileNewPetition}
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          bgcolor: 'warning.main',
          '&:hover': {
            bgcolor: 'warning.dark'
          },
          width: 70,
          height: 70
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <AddIcon sx={{ fontSize: 32 }} />
          <Typography variant="caption" sx={{ display: 'block', fontSize: 9, mt: -0.5 }}>
            FILE
          </Typography>
        </Box>
      </Fab>
    </Box>
  )
}
