import { useState, useEffect } from 'react'
import { Box, Typography, Grid, IconButton } from '@mui/material'
import {
  ChevronLeft, ChevronRight, Sync, Gavel, People, Assignment,
  AccessTime, LocationOn, Person, Close
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge } from './lawyerTheme'

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

const mockEvents = [
  { id: 1, type: 'hearing', title: 'KL/HC/2025/123456', location: 'High Court, Hall 4', client: 'Rahul Menon', date: new Date(2026,1,5), time: '10:30 AM', status: 'completed' },
  { id: 2, type: 'hearing', title: 'KL/HC/2025/789012', location: 'District Court, Hall 2', client: 'Priya Sharma', date: new Date(2026,1,15), time: '2:00 PM', status: 'scheduled' },
  { id: 3, type: 'meeting', title: 'Meeting: Anand Kumar', location: 'Office', client: 'Anand Kumar', date: new Date(2026,1,12), time: '11:00 AM', status: 'scheduled' },
  { id: 4, type: 'deadline', title: 'Due: Counter Affidavit', location: 'N/A', client: 'Rahul Menon', date: new Date(2026,1,20), time: '5:00 PM', status: 'pending' },
]

const typeColors = { hearing: { c: C.p2, bg: C.violetBg }, meeting: { c: C.sky, bg: C.blueBg }, deadline: { c: C.amber, bg: C.amberBg } }
const typeIcons = { hearing: <Gavel sx={{ fontSize: 12 }} />, meeting: <People sx={{ fontSize: 12 }} />, deadline: <Assignment sx={{ fontSize: 12 }} /> }

export default function LawyerCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 1, 1))
  const [events] = useState(mockEvents)
  const [selectedEvent, setSelectedEvent] = useState(null)

  const getDays = () => {
    const y = currentDate.getFullYear(), m = currentDate.getMonth()
    const first = new Date(y, m, 1), last = new Date(y, m + 1, 0)
    const days = []
    for (let i = 0; i < first.getDay(); i++) days.push(null)
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(y, m, d))
    return days
  }

  const getEventsForDate = (date) => date ? events.filter(e => e.date.toDateString() === date.toDateString()) : []
  const isToday = (date) => date && date.toDateString() === new Date().toDateString()
  const upcoming = events.filter(e => e.date >= new Date()).sort((a,b) => a.date - b.date).slice(0, 4)

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
        <SectionHeader label="Schedule" title="Master Calendar" />
        <Box onClick={() => {}} sx={{
          px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
          background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
          transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' },
        }}>
          <Sync sx={{ fontSize: 16, color: '#fff' }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Sync Court</Typography>
        </Box>
      </Box>

      <Grid container spacing={2}>
        {/* Calendar (9 cols) */}
        <Grid item xs={12} md={9}>
          <GlassCard sx={{ p: 2.5 }} delay={0.1} hover={false}>
            {/* Month Nav */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <IconButton onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth()-1))} sx={{ color: C.text3 }}>
                <ChevronLeft />
              </IconButton>
              <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: C.text }}>
                {MONTH_NAMES[currentDate.getMonth()]} {currentDate.getFullYear()}
              </Typography>
              <IconButton onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth()+1))} sx={{ color: C.text3 }}>
                <ChevronRight />
              </IconButton>
            </Box>

            {/* Day Headers */}
            <Grid container spacing={0.5} sx={{ mb: 0.5 }}>
              {DAY_NAMES.map(d => (
                <Grid item xs={12/7} key={d}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', fontWeight: 600, color: C.text3, textAlign: 'center', textTransform: 'uppercase' }}>{d}</Typography>
                </Grid>
              ))}
            </Grid>

            {/* Calendar Grid */}
            <Grid container spacing={0.5}>
              {getDays().map((date, i) => {
                const dayEvents = getEventsForDate(date)
                return (
                  <Grid item xs={12/7} key={i}>
                    {date ? (
                      <Box sx={{
                        minHeight: 90, p: 0.8, borderRadius: '10px', cursor: 'pointer',
                        bgcolor: isToday(date) ? C.violetBg : C.surface,
                        border: isToday(date) ? `1px solid ${C.p2}40` : '1px solid transparent',
                        transition: 'all 0.2s',
                        '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}25` },
                      }}>
                        <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', fontWeight: isToday(date) ? 700 : 500, color: isToday(date) ? C.p2 : C.text2, mb: 0.5 }}>
                          {date.getDate()}
                        </Typography>
                        {dayEvents.map(evt => (
                          <Box key={evt.id} onClick={() => setSelectedEvent(evt)} sx={{
                            px: 0.8, py: 0.3, mb: 0.3, borderRadius: '6px',
                            bgcolor: typeColors[evt.type]?.bg || C.surface,
                            display: 'flex', alignItems: 'center', gap: 0.4, cursor: 'pointer',
                            '&:hover': { transform: 'scale(1.02)' },
                          }}>
                            <Box sx={{ color: typeColors[evt.type]?.c }}>{typeIcons[evt.type]}</Box>
                            <Typography sx={{ fontFamily: FF, fontSize: '0.58rem', fontWeight: 600, color: typeColors[evt.type]?.c, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                              {evt.title}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    ) : <Box sx={{ minHeight: 90 }} />}
                  </Grid>
                )
              })}
            </Grid>
          </GlassCard>
        </Grid>

        {/* Sidebar (3 cols) */}
        <Grid item xs={12} md={3}>
          {/* Upcoming */}
          <GlassCard sx={{ p: 2, mb: 2 }} delay={0.2}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Upcoming</Typography>
            {upcoming.length === 0 ? (
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3 }}>No upcoming events</Typography>
            ) : upcoming.map(evt => (
              <Box key={evt.id} onClick={() => setSelectedEvent(evt)} sx={{
                p: 1.2, mb: 1, borderRadius: '10px', bgcolor: C.surface, cursor: 'pointer',
                transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.3 }}>
                  <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: typeColors[evt.type]?.c }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>
                    {evt.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </Typography>
                </Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>{evt.title}</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>{evt.time} • {evt.client}</Typography>
              </Box>
            ))}
          </GlassCard>

          {/* Legend */}
          <GlassCard sx={{ p: 2 }} delay={0.3}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text, mb: 1.5 }}>Legend</Typography>
            {[
              { label: 'Court Hearings', color: C.p2 },
              { label: 'Client Meetings', color: C.sky },
              { label: 'Filing Deadlines', color: C.amber },
            ].map(l => (
              <Box key={l.label} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: l.color }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text2 }}>{l.label}</Typography>
              </Box>
            ))}
          </GlassCard>
        </Grid>
      </Grid>

      {/* Event Detail Overlay */}
      {selectedEvent && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setSelectedEvent(null)}>
          <GlassCard sx={{ width: 420, p: 0, animation: 'jScaleIn 0.3s ease both' }} hover={false} onClick={e => e.stopPropagation()}>
            <Box sx={{ px: 3, py: 2, borderBottom: `1px solid ${C.glassB}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.text }}>Event Details</Typography>
              <IconButton onClick={() => setSelectedEvent(null)} sx={{ color: C.text3 }}><Close sx={{ fontSize: 18 }} /></IconButton>
            </Box>
            <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {[
                { icon: <AccessTime sx={{ fontSize: 16 }} />, label: 'Time', value: selectedEvent.time },
                { icon: typeIcons[selectedEvent.type], label: 'Event', value: selectedEvent.title },
                { icon: <LocationOn sx={{ fontSize: 16 }} />, label: 'Location', value: selectedEvent.location },
                { icon: <Person sx={{ fontSize: 16 }} />, label: 'Client', value: selectedEvent.client },
              ].map((r, i) => (
                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ color: C.p2 }}>{r.icon}</Box>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, minWidth: 60 }}>{r.label}</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{r.value}</Typography>
                </Box>
              ))}
              <StatusBadge
                label={selectedEvent.status.toUpperCase()}
                color={selectedEvent.status === 'completed' ? C.green : C.amber}
                bg={selectedEvent.status === 'completed' ? C.greenBg : C.amberBg}
              />
            </Box>
          </GlassCard>
        </Box>
      )}
    </Box>
  )
}
