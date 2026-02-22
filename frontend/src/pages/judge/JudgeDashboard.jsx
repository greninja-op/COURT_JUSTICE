import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Grid, Card, CardContent, Typography, Box, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Tabs, Tab, Chip, Skeleton, Alert
} from '@mui/material'
import {
  Gavel as GavelIcon,
  Assignment as AssignmentIcon,
  Warning as WarningIcon,
  PlayArrow as StartIcon,
  Edit as EditIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material'
import api from '../../api/axios'

// Mock Dashboard Data
const mockDashboardData = {
  judgeName: "Justice A. K. Jayasankaran Nambiar",
  stats: {
    hearingsToday: 12,
    pendingVerdicts: 4,
    urgentMotions: 2
  },
  todayHearings: [
    {
      id: 1,
      time: "10:30 AM",
      caseNumber: "WP(C) 1234/2025",
      petitioner: "Rahul Menon",
      respondent: "State of Kerala",
      status: "Admission Hearing",
      stage: "Fresh Admission"
    },
    {
      id: 2,
      time: "11:15 AM",
      caseNumber: "BA 567/2025",
      petitioner: "Sarah Thomas",
      respondent: "Circle Inspector, Kochi",
      status: "Bail Hearing",
      stage: "Argument"
    },
    {
      id: 3,
      time: "02:00 PM",
      caseNumber: "OP(FC) 890/2025",
      petitioner: "K. Ravi",
      respondent: "L. Ravi",
      status: "Divorce Petition",
      stage: "Evidence"
    },
    {
      id: 4,
      time: "03:30 PM",
      caseNumber: "CRL.A 234/2025",
      petitioner: "State of Kerala",
      respondent: "Anil Kumar",
      status: "Criminal Appeal",
      stage: "Final Arguments"
    }
  ],
  pendingJudgments: [
    {
      id: 101,
      caseNumber: "Crl.MC 450/2024",
      parties: "State vs. Manoj Kumar",
      daysPending: 5,
      lastHearing: "2026-01-28",
      status: "Reserved for Orders"
    },
    {
      id: 102,
      caseNumber: "WP(C) 990/2025",
      parties: "Green Earth NGO vs. District Collector",
      daysPending: 2,
      lastHearing: "2026-01-30",
      status: "Verdict Pending"
    },
    {
      id: 103,
      caseNumber: "BA 123/2024",
      parties: "Rajesh Kumar vs. State",
      daysPending: 9,
      lastHearing: "2026-01-24",
      status: "Judgment Reserved"
    }
  ]
}

export default function JudgeDashboard() {
  const [activeTab, setActiveTab] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stats, setStats] = useState({
    pendingCount: 0,
    todaysHearings: 0,
    activeCaseload: 0,
    disposedYearly: 0
  })
  const navigate = useNavigate()

  // Fetch judge stats on mount
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const response = await api.get('/api/judge/stats')
        
        if (response.data.success) {
          setStats(response.data.stats)
        }
      } catch (err) {
        console.error('Failed to fetch judge stats:', err)
        setError(err.response?.data?.message || 'Failed to load dashboard statistics')
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const handleStartHearing = (hearingId) => {
    console.log('Starting hearing:', hearingId)
    navigate(`/judge/active-cases?hearing=${hearingId}`)
  }

  const handleWriteVerdict = (caseId) => {
    console.log('Writing verdict for case:', caseId)
    navigate(`/judge/write-judgment?case=${caseId}`)
  }

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue)
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ color: 'error.main', fontWeight: 600 }}>
          Judge's Cockpit
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Welcome, Justice
        </Typography>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Top Section: Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={3}>
          <Card elevation={3} sx={{ bgcolor: 'error.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                  ) : (
                    <Typography variant="h3" fontWeight="bold">
                      {stats.pendingCount}
                    </Typography>
                  )}
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Pending Review
                  </Typography>
                </Box>
                <GavelIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3} sx={{ bgcolor: 'success.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                  ) : (
                    <Typography variant="h3" fontWeight="bold">
                      {stats.todaysHearings}
                    </Typography>
                  )}
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Hearings Today
                  </Typography>
                </Box>
                <TimeIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3} sx={{ bgcolor: 'warning.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                  ) : (
                    <Typography variant="h3" fontWeight="bold">
                      {stats.activeCaseload}
                    </Typography>
                  )}
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Active Caseload
                  </Typography>
                </Box>
                <AssignmentIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card elevation={3} sx={{ bgcolor: 'info.main', color: 'white' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                  ) : (
                    <Typography variant="h3" fontWeight="bold">
                      {stats.disposedYearly}
                    </Typography>
                  )}
                  <Typography variant="subtitle1" sx={{ mt: 1 }}>
                    Disposed (Year)
                  </Typography>
                </Box>
                <WarningIcon sx={{ fontSize: 60, opacity: 0.8 }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Section: Tabbed View */}
      <Paper elevation={3} sx={{ p: 0 }}>
        {/* Tabs Header */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs 
            value={activeTab} 
            onChange={handleTabChange}
            sx={{
              '& .MuiTab-root': {
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                minHeight: 64,
                px: 4
              },
              '& .Mui-selected': {
                color: 'error.main'
              }
            }}
            TabIndicatorProps={{
              style: { backgroundColor: '#d32f2f', height: 3 }
            }}
          >
            <Tab 
              label="Today's Cause List" 
              icon={<GavelIcon />} 
              iconPosition="start"
            />
            <Tab 
              label="Pending Verdicts" 
              icon={<AssignmentIcon />} 
              iconPosition="start"
            />
          </Tabs>
        </Box>

        {/* Tab Content */}
        <Box sx={{ p: 3 }}>
          {/* Tab A: Today's Cause List (Active) */}
          {activeTab === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                Hearings scheduled for {new Date().toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </Typography>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.100' }}>
                      <TableCell><strong>Time</strong></TableCell>
                      <TableCell><strong>Case Number</strong></TableCell>
                      <TableCell><strong>Parties</strong></TableCell>
                      <TableCell><strong>Status</strong></TableCell>
                      <TableCell align="center"><strong>Action</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockDashboardData.todayHearings.map((hearing) => (
                      <TableRow key={hearing.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <TimeIcon sx={{ mr: 1, color: 'text.secondary', fontSize: 20 }} />
                            <Typography variant="body2" fontWeight="bold">
                              {hearing.time}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="bold" color="error.main">
                            {hearing.caseNumber}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {hearing.stage}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">
                            {hearing.petitioner} <strong>vs</strong> {hearing.respondent}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip 
                            label={hearing.status} 
                            size="small" 
                            color="primary"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="center">
                          <Button
                            variant="contained"
                            color="success"
                            size="medium"
                            startIcon={<StartIcon />}
                            onClick={() => handleStartHearing(hearing.id)}
                            sx={{ fontWeight: 'bold' }}
                          >
                            Start Hearing
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}

          {/* Tab B: Pending Verdicts */}
          {activeTab === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                Cases awaiting verdict preparation and upload
              </Typography>

              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'grey.100' }}>
                      <TableCell><strong>Case Number</strong></TableCell>
                      <TableCell><strong>Parties</strong></TableCell>
                      <TableCell><strong>Days Pending</strong></TableCell>
                      <TableCell><strong>Last Hearing</strong></TableCell>
                      <TableCell align="center"><strong>Action</strong></TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {mockDashboardData.pendingJudgments.map((judgment) => {
                      const isUrgent = judgment.daysPending > 7
                      
                      return (
                        <TableRow key={judgment.id} hover>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold" color="warning.main">
                              {judgment.caseNumber}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {judgment.status}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {judgment.parties}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={`${judgment.daysPending} days`}
                              size="small"
                              sx={{
                                bgcolor: isUrgent ? 'error.light' : 'warning.light',
                                color: isUrgent ? 'error.dark' : 'warning.dark',
                                fontWeight: 'bold'
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(judgment.lastHearing).toLocaleDateString()}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Button
                              variant="contained"
                              color="primary"
                              size="medium"
                              startIcon={<EditIcon />}
                              onClick={() => handleWriteVerdict(judgment.id)}
                              sx={{ fontWeight: 'bold' }}
                            >
                              Write Verdict
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          )}
        </Box>
      </Paper>
    </Box>
  )
}
