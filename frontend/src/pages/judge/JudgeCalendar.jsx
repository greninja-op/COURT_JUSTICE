import { useState, useEffect } from 'react'
import {
  Box, Typography, Paper, Grid, Dialog, DialogTitle, DialogContent,
  List, ListItem, Chip, IconButton, Card, CardContent,
  Divider, Alert, Badge
} from '@mui/material'
import {
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
  Close as CloseIcon,
  Gavel as GavelIcon,
  AccessTime as TimeIcon
} from '@mui/icons-material'
import api from '../../api/axios'

export default function JudgeCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [hearings, setHearings] = useState([])
  const [workloadMap, setWorkloadMap] = useState({})
  const [selectedDate, setSelectedDate] = useState(null)
  const [dailyCauseList, setDailyCauseList] = useState([])
  const [dialogOpen, setDialogOpen] = useState(false)

  useEffect(() => {
    fetchMonthHearings()
  }, [currentDate])

  const fetchMonthHearings = async () => {
    try {
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth() + 1
      
      const response = await api.get(`/judge/hearings/month?year=${year}&month=${month}`)
      setHearings(response.data)
      
      // Calculate workload map
      const workload = {}
      response.data.forEach(hearing => {
        const date = new Date(hearing.hearing_date).toDateString()
        workload[date] = (workload[date] || 0) + 1
      })
      setWorkloadMap(workload)
    } catch (err) {
      console.error('Failed to fetch hearings:', err)
    }
  }

  const getWorkloadColor = (count) => {
    if (!count) return 'transparent'
    if (count < 10) return '#4caf50' // Green - Low traffic
    if (count <= 20) return '#ff9800' // Orange - Moderate
    return '#f44336' // Red - Overloaded
  }

  const getWorkloadLabel = (count) => {
    if (!count) return 'No hearings'
    if (count < 10) return `${count} hearings - Low traffic`
    if (count <= 20) return `${count} hearings - Moderate load`
    return `${count} hearings - Overloaded!`
  }

  const handleDateClick = async (date) => {
    setSelectedDate(date)
    
    // Filter hearings for selected date
    const dateStr = date.toDateString()
    const dayHearings = hearings.filter(h => 
      new Date(h.hearing_date).toDateString() === dateStr
    )
    
    // Sort by time
    dayHearings.sort((a, b) => {
      const timeA = a.hearing_time || '00:00'
      const timeB = b.hearing_time || '00:00'
      return timeA.localeCompare(timeB)
    })
    
    setDailyCauseList(dayHearings)
    setDialogOpen(true)
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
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

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Court Load Manager
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Visual workload calendar with hearing distribution across your courtroom
      </Typography>

      {/* Legend */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          Workload Indicators:
        </Typography>
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 24, height: 24, bgcolor: '#4caf50', borderRadius: 1 }} />
            <Typography variant="body2">Low Traffic (&lt; 10 cases)</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 24, height: 24, bgcolor: '#ff9800', borderRadius: 1 }} />
            <Typography variant="body2">Moderate Load (10-20 cases)</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 24, height: 24, bgcolor: '#f44336', borderRadius: 1 }} />
            <Typography variant="body2">Overloaded (&gt; 20 cases)</Typography>
          </Box>
        </Box>
      </Paper>

      {/* Calendar */}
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
              <Typography variant="subtitle2" align="center" color="text.secondary">
                {day}
              </Typography>
            </Grid>
          ))}
        </Grid>

        {/* Calendar Grid */}
        <Grid container spacing={1}>
          {days.map((date, index) => {
            const dateStr = date?.toDateString()
            const count = workloadMap[dateStr] || 0
            const bgColor = getWorkloadColor(count)
            
            return (
              <Grid item xs={12/7} key={index}>
                {date ? (
                  <Card
                    sx={{
                      minHeight: 100,
                      cursor: 'pointer',
                      bgcolor: bgColor,
                      border: isToday(date) ? '3px solid #1976d2' : 'none',
                      transition: 'transform 0.2s',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: 3
                      }
                    }}
                    onClick={() => handleDateClick(date)}
                  >
                    <CardContent sx={{ p: 1 }}>
                      <Typography 
                        variant="body2" 
                        fontWeight="bold"
                        color={count > 0 ? 'white' : 'text.primary'}
                      >
                        {date.getDate()}
                      </Typography>
                      {count > 0 && (
                        <Badge 
                          badgeContent={count} 
                          color="error"
                          sx={{ 
                            mt: 1,
                            '& .MuiBadge-badge': {
                              bgcolor: 'white',
                              color: bgColor,
                              fontWeight: 'bold'
                            }
                          }}
                        >
                          <GavelIcon sx={{ color: 'white', fontSize: 20 }} />
                        </Badge>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <Box sx={{ minHeight: 100 }} />
                )}
              </Grid>
            )
          })}
        </Grid>
      </Paper>

      {/* Daily Cause List Dialog */}
      <Dialog 
        open={dialogOpen} 
        onClose={() => setDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="h6">
                Daily Cause List
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedDate?.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </Typography>
            </Box>
            <IconButton onClick={() => setDialogOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {dailyCauseList.length === 0 ? (
            <Alert severity="info">
              No hearings scheduled for this date
            </Alert>
          ) : (
            <>
              <Alert severity="warning" sx={{ mb: 2 }}>
                <Typography variant="body2">
                  <strong>{dailyCauseList.length} hearings</strong> scheduled - {
                    getWorkloadLabel(dailyCauseList.length)
                  }
                </Typography>
              </Alert>
              
              <List>
                {dailyCauseList.map((hearing, index) => (
                  <Box key={hearing.id}>
                    <ListItem
                      sx={{
                        bgcolor: 'grey.50',
                        borderRadius: 1,
                        mb: 1,
                        flexDirection: 'column',
                        alignItems: 'flex-start'
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', mb: 1 }}>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {index + 1}. {hearing.case_title || `Case #${hearing.case_id}`}
                        </Typography>
                        <Chip 
                          icon={<TimeIcon />}
                          label={hearing.hearing_time || '10:00 AM'} 
                          size="small" 
                          color="error"
                        />
                      </Box>
                      
                      <Typography variant="body2" color="text.secondary">
                        CNR: {hearing.cnr_number || 'N/A'}
                      </Typography>
                      
                      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                        <Chip label={hearing.case_type || 'CIVIL'} size="small" />
                        <Chip label={hearing.status || 'SCHEDULED'} size="small" color="primary" />
                      </Box>
                      
                      {hearing.notes && (
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                          Notes: {hearing.notes}
                        </Typography>
                      )}
                    </ListItem>
                    {index < dailyCauseList.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  )
}
