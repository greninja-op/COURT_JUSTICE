import { useState, useEffect } from 'react'
import {
  Box, Typography, Paper, Grid, Dialog, DialogTitle, DialogContent,
  Button, IconButton, Card, CardContent, Chip, Alert, Divider
} from '@mui/material'
import {
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
  Close as CloseIcon,
  Sync as SyncIcon,
  Gavel as GavelIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  AccessTime as TimeIcon,
  LocationOn as LocationIcon,
  Person as PersonIcon
} from '@mui/icons-material'

export default function LawyerCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1)) // February 2026
  const [events, setEvents] = useState([])
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState(null)

  useEffect(() => {
    loadMockData()
  }, [currentDate])

  const loadMockData = () => {
    // Mock data for February 2026
    const mockEvents = [
      {
        id: 1,
        type: 'hearing',
        title: 'KL/HC/2025/123456',
        location: 'High Court, Hall 4',
        client: 'Rahul Menon',
        date: new Date(2026, 1, 5), // Feb 5 (passed)
        time: '10:30 AM',
        status: 'completed'
      },
      {
        id: 2,
        type: 'hearing',
        title: 'KL/HC/2025/789012',
        location: 'District Court, Hall 2',
        client: 'Priya Sharma',
        date: new Date(2026, 1, 15), // Feb 15 (upcoming)
        time: '2:00 PM',
        status: 'scheduled'
      },
      {
        id: 3,
        type: 'meeting',
        title: 'Meeting: Anand Kumar',
        location: 'Office',
        client: 'Anand Kumar',
        date: new Date(2026, 1, 12), // Feb 12
        time: '11:00 AM',
        status: 'scheduled'
      },
      {
        id: 4,
        type: 'deadline',
        title: 'Due: Counter Affidavit',
        location: 'N/A',
        client: 'Rahul Menon',
        date: new Date(2026, 1, 20), // Feb 20
        time: '5:00 PM',
        status: 'pending'
      }
    ]
    setEvents(mockEvents)
  }

  const handleSync = () => {
    alert('Syncing with court system...')
    loadMockData()
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const handleEventClick = (event) => {
    setSelectedEvent(event)
    setDialogOpen(true)
  }

  const handleDateClick = (date) => {
    setSelectedDate(date)
    setDialogOpen(true)
  }

  const getDaysInMonth = () => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const getEventsForDate = (date) => {
    if (!date) return []
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    )
  }

  const getUpcomingEvents = () => {
    const today = new Date()
    return events
      .filter(event => event.date >= today)
      .sort((a, b) => a.date - b.date)
      .slice(0, 3)
  }

  const getEventColor = (type) => {
    switch (type) {
      case 'hearing': return '#f44336' // Red
      case 'meeting': return '#2196f3' // Blue
      case 'deadline': return '#ff9800' // Amber/Orange
      default: return '#9e9e9e'
    }
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'hearing': return <GavelIcon sx={{ fontSize: 14 }} />
      case 'meeting': return <PeopleIcon sx={{ fontSize: 14 }} />
      case 'deadline': return <AssignmentIcon sx={{ fontSize: 14 }} />
      default: return null
    }
  }

  const isToday = (date) => {
    if (!date) return false
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const days = getDaysInMonth()
  const upcomingEvents = getUpcomingEvents()

  return (
    <Box sx={{ display: 'flex', gap: 3 }}>
      {/* Main Calendar */}
      <Box sx={{ flex: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4">
            Master Schedule
          </Typography>
          <Button
            variant="contained"
            startIcon={<SyncIcon />}
            onClick={handleSync}
            sx={{ bgcolor: '#1976d2' }}
          >
            Sync with Court
          </Button>
        </Box>

        {/* Calendar Paper */}
        <Paper elevation={2} sx={{ p: 3 }}>
          {/* Month Navigation */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <IconButton onClick={handlePrevMonth}>
              <PrevIcon />
            </IconButton>
            <Typography variant="h5">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </Typography>
            <IconButton onClick={handleNextMonth}>
              <NextIcon />
            </IconButton>
          </Box>

          {/* Day Headers */}
          <Grid container spacing={1} sx={{ mb: 1 }}>
            {dayNames.map(day => (
              <Grid item xs={12/7} key={day}>
                <Typography variant="subtitle2" align="center" color="text.secondary" fontWeight="bold">
                  {day}
                </Typography>
              </Grid>
            ))}
          </Grid>

          {/* Calendar Grid */}
          <Grid container spacing={1}>
            {days.map((date, index) => {
              const dayEvents = getEventsForDate(date)
              
              return (
                <Grid item xs={12/7} key={index}>
                  {date ? (
                    <Card
                      sx={{
                        minHeight: 120,
                        cursor: 'pointer',
                        border: isToday(date) ? '3px solid #1976d2' : '1px solid #e0e0e0',
                        bgcolor: isToday(date) ? '#e3f2fd' : 'white',
                        transition: 'all 0.2s',
                        '&:hover': {
                          transform: 'scale(1.02)',
                          boxShadow: 3
                        }
                      }}
                      onClick={() => dayEvents.length === 0 && handleDateClick(date)}
                    >
                      <CardContent sx={{ p: 1, height: '100%' }}>
                        <Typography 
                          variant="body2" 
                          fontWeight="bold"
                          sx={{ mb: 0.5 }}
                        >
                          {date.getDate()}
                        </Typography>
                        
                        {/* Event Chips */}
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                          {dayEvents.map(event => (
                            <Chip
                              key={event.id}
                              label={event.title}
                              size="small"
                              icon={getEventIcon(event.type)}
                              onClick={(e) => {
                                e.stopPropagation()
                                handleEventClick(event)
                              }}
                              sx={{
                                bgcolor: getEventColor(event.type),
                                color: 'white',
                                fontSize: '0.7rem',
                                height: 'auto',
                                minHeight: 24,
                                '& .MuiChip-label': {
                                  whiteSpace: 'normal',
                                  padding: '4px 8px'
                                },
                                '& .MuiChip-icon': {
                                  color: 'white'
                                }
                              }}
                            />
                          ))}
                        </Box>
                      </CardContent>
                    </Card>
                  ) : (
                    <Box sx={{ minHeight: 120 }} />
                  )}
                </Grid>
              )
            })}
          </Grid>
        </Paper>
      </Box>

      {/* Side Panel */}
      <Box sx={{ width: 320 }}>
        {/* Upcoming Agenda */}
        <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            Upcoming Agenda
          </Typography>
          <Divider sx={{ mb: 2 }} />
          
          {upcomingEvents.length === 0 ? (
            <Alert severity="info">No upcoming events</Alert>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {upcomingEvents.map(event => (
                <Card 
                  key={event.id}
                  sx={{ 
                    cursor: 'pointer',
                    '&:hover': { boxShadow: 3 }
                  }}
                  onClick={() => handleEventClick(event)}
                >
                  <CardContent sx={{ p: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Box 
                        sx={{ 
                          width: 8, 
                          height: 8, 
                          borderRadius: '50%', 
                          bgcolor: getEventColor(event.type) 
                        }} 
                      />
                      <Typography variant="caption" color="text.secondary">
                        {event.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold" sx={{ mb: 0.5 }}>
                      {event.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {event.time} • {event.client}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </Paper>

        {/* Legend */}
        <Paper elevation={2} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Legend
          </Typography>
          <Divider sx={{ mb: 2 }} />
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#f44336' }} />
              <Typography variant="body2">Court Hearings</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#2196f3' }} />
              <Typography variant="body2">Client Meetings</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: '#ff9800' }} />
              <Typography variant="body2">Filing Deadlines</Typography>
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Event Details Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">
              {selectedEvent ? 'Event Details' : 'Add Reminder'}
            </Typography>
            <IconButton onClick={() => setDialogOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedEvent ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TimeIcon color="action" />
                <Typography variant="body1">
                  <strong>Time:</strong> {selectedEvent.time}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {getEventIcon(selectedEvent.type)}
                <Typography variant="body1">
                  <strong>Event:</strong> {selectedEvent.title}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LocationIcon color="action" />
                <Typography variant="body1">
                  <strong>Location:</strong> {selectedEvent.location}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonIcon color="action" />
                <Typography variant="body1">
                  <strong>Client:</strong> {selectedEvent.client}
                </Typography>
              </Box>

              <Chip 
                label={selectedEvent.status.toUpperCase()} 
                color={selectedEvent.status === 'completed' ? 'success' : 'warning'}
                sx={{ alignSelf: 'flex-start' }}
              />
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', py: 3 }}>
              <Typography variant="body1" color="text.secondary" gutterBottom>
                No events scheduled for {selectedDate?.toLocaleDateString()}
              </Typography>
              <Button 
                variant="contained" 
                sx={{ mt: 2 }}
                onClick={() => alert('Add reminder functionality coming soon!')}
              >
                Add Reminder
              </Button>
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  )
}
