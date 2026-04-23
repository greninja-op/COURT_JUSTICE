import { useState, useEffect } from 'react'
import {
  Box, Typography, Grid, IconButton,
} from '@mui/material'
import {
  ChevronLeft as PrevIcon,
  ChevronRight as NextIcon,
  Gavel as GavelIcon,
  AccessTime as TimeIcon,
  CalendarMonth as CalIcon,
  TrendingUp as TrendIcon,
  EventBusy as FreeIcon,
} from '@mui/icons-material'
import api from '../../api/axios'
import { C, FF, MONO, GlassCard, SectionHeader } from './judgeTheme'

export default function JudgeCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [hearings, setHearings] = useState([])
  const [workloadMap, setWorkloadMap] = useState({})
  const [selectedDate, setSelectedDate] = useState(null)
  const [dailyCauseList, setDailyCauseList] = useState([])
  useEffect(() => { fetchMonthHearings() }, [currentDate])

  const fetchMonthHearings = async () => {
    try {
      const year = currentDate.getFullYear()
      const month = currentDate.getMonth() + 1
      const response = await api.get(`/judge/hearings/month?year=${year}&month=${month}`)
      setHearings(response.data)
      const workload = {}
      response.data.forEach(h => {
        const d = new Date(h.hearing_date).toDateString()
        workload[d] = (workload[d] || 0) + 1
      })
      setWorkloadMap(workload)
    } catch (err) {
      console.error('Failed to fetch hearings:', err)
    }
  }

  const getWorkloadColor = (count) => {
    if (!count) return null
    if (count < 10) return C.green
    if (count <= 20) return C.amber
    return C.red
  }
  const getWorkloadBg = (count) => {
    if (!count) return 'transparent'
    if (count < 10) return C.greenBg
    if (count <= 20) return C.amberBg
    return C.redBg
  }
  const getWorkloadLabel = (count) => {
    if (!count) return 'No hearings'
    if (count < 10) return `${count} hearings — Low traffic`
    if (count <= 20) return `${count} hearings — Moderate load`
    return `${count} hearings — Overloaded!`
  }

  const handlePrevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  const handleNextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))

  const getDaysInMonth = () => {
    const y = currentDate.getFullYear(), m = currentDate.getMonth()
    const first = new Date(y, m, 1), last = new Date(y, m + 1, 0)
    const days = []
    for (let i = 0; i < first.getDay(); i++) days.push(null)
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(y, m, d))
    return days
  }

  const isToday = (d) => d && d.toDateString() === new Date().toDateString()

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const days = getDaysInMonth()

  /* ── month stats ── */
  const totalHearings = Object.values(workloadMap).reduce((s, v) => s + v, 0)
  const busiestDay = Object.entries(workloadMap).sort((a, b) => b[1] - a[1])[0]
  const freeDays = days.filter(d => d && !workloadMap[d.toDateString()]).length

  /* ── Upcoming hearings (next 5 from today) ── */
  const upcomingHearings = hearings
    .filter(h => new Date(h.hearing_date) >= new Date(new Date().toDateString()))
    .sort((a, b) => new Date(a.hearing_date) - new Date(b.hearing_date) || (a.hearing_time || '').localeCompare(b.hearing_time || ''))
    .slice(0, 5)

  /* ── handle inline date select (no dialog) ── */
  const handleDateSelect = (date) => {
    setSelectedDate(date)
    const dateStr = date.toDateString()
    const dayH = hearings.filter(h => new Date(h.hearing_date).toDateString() === dateStr)
    dayH.sort((a, b) => (a.hearing_time || '00:00').localeCompare(b.hearing_time || '00:00'))
    setDailyCauseList(dayH)
  }

  const isSelected = (d) => d && selectedDate && d.toDateString() === selectedDate.toDateString()

  return (
    <Box>
      <SectionHeader label="Workload Heatmap" title="Court Load Manager" />

      <Grid container spacing={2.5}>
        {/* ════════ FULL WIDTH: Calendar ════════ */}
        <Grid item xs={12}>
          <GlassCard delay={0.05} sx={{ p: 0, overflow: 'hidden' }}>
            {/* ── Header with gradient bg ── */}
            <Box sx={{
              px: 3, pt: 2.5, pb: 2,
              background: `linear-gradient(135deg, ${C.p1}30, ${C.p2}18, transparent)`,
              borderBottom: `1px solid ${C.glassB}`,
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <IconButton onClick={handlePrevMonth} size="small" sx={{
                    color: C.p2, bgcolor: `${C.p2}12`, width: 30, height: 30,
                    '&:hover': { bgcolor: `${C.p2}25` }, transition: 'all 0.2s',
                  }}>
                    <PrevIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                  <Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '1.15rem', fontWeight: 800, color: C.text, lineHeight: 1.2 }}>
                      {monthNames[currentDate.getMonth()]}
                      <Box component="span" sx={{ color: C.p2, ml: 0.8, fontWeight: 600 }}>{currentDate.getFullYear()}</Box>
                    </Typography>
                  </Box>
                  <IconButton onClick={handleNextMonth} size="small" sx={{
                    color: C.p2, bgcolor: `${C.p2}12`, width: 30, height: 30,
                    '&:hover': { bgcolor: `${C.p2}25` }, transition: 'all 0.2s',
                  }}>
                    <NextIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                </Box>
                {/* Mini legend */}
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  {[
                    { color: C.green, label: 'Low' },
                    { color: C.amber, label: 'Mid' },
                    { color: C.red, label: 'High' },
                  ].map((l, i) => (
                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                      <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: l.color }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.text3 }}>{l.label}</Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>

            {/* ── Calendar body ── */}
            <Box sx={{ p: 3 }}>
              {/* Day headers */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', mb: 2 }}>
                {dayNames.map((d, i) => (
                  <Typography key={d} sx={{
                    fontFamily: FF, fontSize: '0.75rem', fontWeight: 700, textAlign: 'center',
                    color: (i === 0 || i === 6) ? C.pink : C.text3, textTransform: 'uppercase', letterSpacing: '0.06em', py: 0.5,
                  }}>
                    {d}
                  </Typography>
                ))}
              </Box>

              {/* Date cells */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px' }}>
                {days.map((date, idx) => {
                  if (!date) return <Box key={idx} />
                  const dateStr = date.toDateString()
                  const count = workloadMap[dateStr] || 0
                  const wColor = getWorkloadColor(count)
                  const today = isToday(date)
                  const sel = isSelected(date)
                  const isPast = date < new Date(new Date().toDateString()) && !today

                  return (
                    <Box
                      key={idx}
                      onClick={() => handleDateSelect(date)}
                      sx={{
                        position: 'relative', textAlign: 'center', cursor: 'pointer',
                        py: 2, borderRadius: '14px', minHeight: 72,
                        bgcolor: sel ? `${C.p2}18` : today ? `${C.cyan}10` : 'transparent',
                        border: sel ? `2px solid ${C.p2}` : today ? `1.5px solid ${C.cyan}50` : '1.5px solid transparent',
                        opacity: isPast ? 0.45 : 1,
                        transition: 'all 0.2s cubic-bezier(0.4,0,0.2,1)',
                        '&:hover': {
                          bgcolor: sel ? `${C.p2}22` : `${C.p2}0a`,
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      <Typography sx={{
                        fontFamily: FF, fontSize: '0.95rem',
                        fontWeight: today ? 800 : sel ? 700 : 500,
                        color: today ? C.cyan : sel ? C.p2 : C.text,
                      }}>
                        {date.getDate()}
                      </Typography>

                      {/* workload indicator bar */}
                      {count > 0 && (
                        <Box sx={{
                          mt: 0.8, mx: 'auto', height: 4, borderRadius: 2,
                          width: `${Math.min(count * 4, 85)}%`,
                          bgcolor: wColor, boxShadow: `0 0 6px ${wColor}40`,
                        }} />
                      )}

                      {/* today dot */}
                      {today && !count && (
                        <Box sx={{
                          mt: 0.8, mx: 'auto', width: 6, height: 6, borderRadius: '50%',
                          bgcolor: C.cyan, boxShadow: `0 0 8px ${C.cyan}`,
                        }} />
                      )}
                    </Box>
                  )
                })}
              </Box>
            </Box>
          </GlassCard>

          {/* ── Mini stat pills below calendar ── */}
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            {[
              { label: 'Hearings', value: totalHearings, color: C.p2 },
              { label: 'Busiest', value: busiestDay ? `${new Date(busiestDay[0]).getDate()} ${monthNames[currentDate.getMonth()].slice(0, 3)}` : '—', color: C.pink },
              { label: 'Free days', value: freeDays, color: C.cyan },
            ].map((s, i) => (
              <GlassCard key={i} delay={0.15 + 0.03 * i} sx={{ flex: 1, p: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: s.color, boxShadow: `0 0 8px ${s.color}40` }} />
                <Typography sx={{ fontFamily: MONO, fontSize: '0.85rem', fontWeight: 800, color: s.color }}>{s.value}</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>{s.label}</Typography>
              </GlassCard>
            ))}
          </Box>
        </Grid>

        {/* ════════ BOTTOM ROW: Day Detail + Upcoming ════════ */}
        <Grid item xs={12} md={7}>
          {/* Selected day panel */}
          <GlassCard delay={0.1} sx={{ p: 0, overflow: 'hidden' }}>
            {/* Day header */}
            <Box sx={{
              px: 2.5, py: 2,
              background: selectedDate
                ? `linear-gradient(135deg, ${getWorkloadColor(dailyCauseList.length) || C.p2}20, transparent)`
                : `linear-gradient(135deg, ${C.p2}15, transparent)`,
              borderBottom: `1px solid ${C.glassB}`,
            }}>
              {selectedDate ? (
                <>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.62rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.3 }}>
                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long' })}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                    <Typography sx={{ fontFamily: FF, fontSize: '2rem', fontWeight: 800, color: C.text, lineHeight: 1 }}>
                      {selectedDate.getDate()}
                    </Typography>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text3 }}>
                      {monthNames[selectedDate.getMonth()].slice(0, 3)} {selectedDate.getFullYear()}
                    </Typography>
                  </Box>
                  <Box sx={{
                    mt: 1, display: 'inline-flex', alignItems: 'center', gap: 0.5,
                    px: 1, py: 0.3, borderRadius: '8px',
                    bgcolor: dailyCauseList.length ? `${getWorkloadColor(dailyCauseList.length)}15` : C.blueBg,
                    border: `1px solid ${dailyCauseList.length ? getWorkloadColor(dailyCauseList.length) + '30' : C.cyan + '30'}`,
                  }}>
                    <GavelIcon sx={{ fontSize: 12, color: dailyCauseList.length ? getWorkloadColor(dailyCauseList.length) : C.cyan }} />
                    <Typography sx={{
                      fontFamily: FF, fontSize: '0.68rem', fontWeight: 700,
                      color: dailyCauseList.length ? getWorkloadColor(dailyCauseList.length) : C.cyan,
                    }}>
                      {dailyCauseList.length ? `${dailyCauseList.length} hearing${dailyCauseList.length > 1 ? 's' : ''}` : 'No hearings'}
                    </Typography>
                  </Box>
                </>
              ) : (
                <Box sx={{ textAlign: 'center', py: 2 }}>
                  <CalIcon sx={{ fontSize: 28, color: C.text3, mb: 0.5 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>Select a date</Typography>
                </Box>
              )}
            </Box>

            {/* Hearings list */}
            <Box sx={{ p: 2 }}>
              {!selectedDate ? (
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, textAlign: 'center', py: 2 }}>
                  Click on any date to view its cause list
                </Typography>
              ) : dailyCauseList.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <FreeIcon sx={{ fontSize: 32, color: C.cyan, mb: 1 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.cyan }}>Free day</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', color: C.text3, mt: 0.5 }}>No hearings scheduled</Typography>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {dailyCauseList.map((h, i) => {
                    const typeColor = (h.case_type || '').toLowerCase().includes('crim') ? C.pink
                      : (h.case_type || '').toLowerCase().includes('fam') ? C.amber : C.cyan
                    return (
                      <Box key={h.id} sx={{
                        p: 1.5, borderRadius: '12px', bgcolor: C.surface,
                        borderLeft: `3px solid ${typeColor}`,
                        transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH, transform: 'translateX(2px)' },
                      }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 700, color: C.text, flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {h.case_title || `Case #${h.case_id}`}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                            <TimeIcon sx={{ fontSize: 11, color: C.cyan }} />
                            <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.cyan }}>{h.hearing_time || '10:00'}</Typography>
                          </Box>
                          <Box sx={{ px: 0.8, py: 0.15, borderRadius: '6px', bgcolor: `${typeColor}15`, border: `1px solid ${typeColor}25` }}>
                            <Typography sx={{ fontFamily: FF, fontSize: '0.58rem', fontWeight: 700, color: typeColor, textTransform: 'uppercase' }}>
                              {h.case_type || 'Civil'}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    )
                  })}
                </Box>
              )}
            </Box>
          </GlassCard>
        </Grid>

        <Grid item xs={12} md={5}>
          {/* ── Upcoming Hearings ── */}
          <GlassCard delay={0.15} sx={{ p: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <TrendIcon sx={{ fontSize: 16, color: C.amber }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: C.text }}>Upcoming</Typography>
            </Box>
            {upcomingHearings.length === 0 ? (
              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, textAlign: 'center', py: 1 }}>
                No upcoming hearings
              </Typography>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {upcomingHearings.map((h, i) => {
                  const hDate = new Date(h.hearing_date)
                  return (
                    <Box key={h.id || i} sx={{
                      display: 'flex', alignItems: 'center', gap: 1.2,
                      p: 1, borderRadius: '10px',
                      transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
                    }}>
                      <Box sx={{
                        minWidth: 36, textAlign: 'center', py: 0.5, borderRadius: '8px',
                        bgcolor: C.violetBg, border: `1px solid ${C.p2}20`,
                      }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 800, color: C.p2, lineHeight: 1 }}>
                          {hDate.getDate()}
                        </Typography>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.5rem', color: C.text3, lineHeight: 1.2 }}>
                          {monthNames[hDate.getMonth()].slice(0, 3)}
                        </Typography>
                      </Box>
                      <Box sx={{ flex: 1, overflow: 'hidden' }}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {h.case_title || `Case #${h.case_id}`}
                        </Typography>
                        <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.text3 }}>
                          {h.hearing_time || '10:00'} · {h.case_type || 'Civil'}
                        </Typography>
                      </Box>
                    </Box>
                  )
                })}
              </Box>
            )}
          </GlassCard>
        </Grid>
      </Grid>
    </Box>
  )
}
