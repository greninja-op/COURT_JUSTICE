import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Box, Typography, Grid, IconButton, Avatar, Tooltip, Badge, Stack,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Button, Skeleton,
} from '@mui/material'
import {
  Dashboard as DashboardIcon, Gavel, Description, FolderOpen,
  CalendarMonth, Person, Notifications, Refresh,
  Assignment, Summarize, PlayArrow, Edit, ArrowUpward, ArrowDownward,
  TrendingUp, TrendingDown, FiberManualRecord, AccessTime,
  KeyboardArrowUp,
  Warning, CheckCircle, Info, Error as ErrorIcon,
  Speed, AccountBalance, Timer,
  Logout,
} from '@mui/icons-material'
import api from '../../api/axios'

/* ═══════════════════════════════════════════════════════════════
   FONTS
   ═══════════════════════════════════════════════════════════════ */
const FF = "'Space Grotesk', sans-serif"
const MONO = "'JetBrains Mono', monospace"

/* ═══════════════════════════════════════════════════════════════
   COLOR SYSTEM — Cosmic Purple (matching DesignTest2)
   ═══════════════════════════════════════════════════════════════ */
const C = {
  bg1:      '#0a0118',
  bg2:      '#120225',
  bg3:      '#1a0436',
  surface:  'rgba(255,255,255,0.04)',
  surfaceH: 'rgba(255,255,255,0.07)',
  glass:    'rgba(255,255,255,0.06)',
  glassB:   'rgba(255,255,255,0.10)',
  text:     '#f0ecf9',
  text2:    '#b8a9d4',
  text3:    '#7b6a9e',
  textD:    '#4a3d6b',
  // Primary — Vivid Purple/Magenta
  p1:       '#c026d3',
  p2:       '#a855f7',
  p3:       '#7c3aed',
  p4:       '#6366f1',
  // Accents
  pink:     '#ec4899',
  rose:     '#f43f5e',
  cyan:     '#22d3ee',
  teal:     '#2dd4bf',
  amber:    '#fbbf24',
  emerald:  '#34d399',
  sky:      '#38bdf8',
  // Semantic
  green:    '#4ade80',
  greenBg:  'rgba(74,222,128,0.1)',
  red:      '#f87171',
  redBg:    'rgba(248,113,113,0.1)',
  amberBg:  'rgba(251,191,36,0.1)',
  blueBg:   'rgba(56,189,248,0.1)',
  violetBg: 'rgba(168,85,247,0.1)',
}

const G = {
  bg:      `linear-gradient(160deg, ${C.bg1} 0%, ${C.bg2} 40%, ${C.bg3} 70%, #220848 100%)`,
  primary: `linear-gradient(135deg, ${C.p1}, ${C.p2}, ${C.p3})`,
  hero:    `linear-gradient(135deg, ${C.p3}, ${C.p2}, ${C.p1}, ${C.pink})`,
  cool:    `linear-gradient(135deg, ${C.p4}, ${C.cyan})`,
  warm:    `linear-gradient(135deg, ${C.pink}, ${C.rose})`,
  danger:  `linear-gradient(135deg, ${C.rose}, ${C.pink})`,
}

/* ═══════════════════════════════════════════════════════════════
   CSS KEYFRAMES
   ═══════════════════════════════════════════════════════════════ */
const KEYFRAMES = `
@keyframes jdFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(30px, -40px) scale(1.05); }
  50%      { transform: translate(-20px, -70px) scale(0.95); }
  75%      { transform: translate(40px, -30px) scale(1.02); }
}
@keyframes jdFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(-40px, -50px) scale(1.08); }
  66%      { transform: translate(30px, -20px) scale(0.93); }
}
@keyframes jdFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(-50px, 30px) scale(1.1); }
}
@keyframes jdFadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes jdFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes jdSlideIn {
  from { opacity: 0; transform: translateX(-30px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes jdSlideInRight {
  from { opacity: 0; transform: translateX(30px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes jdScaleIn {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes jdScaleBounce {
  0%   { opacity: 0; transform: scale(0); }
  60%  { opacity: 1; transform: scale(1.15); }
  80%  { transform: scale(0.95); }
  100% { transform: scale(1); }
}
@keyframes jdCountUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes jdShimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes jdIconPop {
  0%   { transform: scale(0) rotate(-20deg); opacity: 0; }
  60%  { transform: scale(1.2) rotate(5deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes jdBarGrow {
  from { transform: scaleY(0); }
  to   { transform: scaleY(1); }
}
@keyframes jdPulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.4; }
}
@keyframes jdGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(168,85,247,0.3); }
  50%      { box-shadow: 0 0 40px rgba(168,85,247,0.6); }
}
@keyframes jdNavSlide {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes jdWiggle {
  0%, 100% { transform: rotate(0deg); }
  25%      { transform: rotate(3deg); }
  75%      { transform: rotate(-3deg); }
}
@keyframes jdSphereFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
  20%      { transform: translate(40px, -60px) scale(1.06) rotate(5deg); }
  40%      { transform: translate(-30px, -90px) scale(0.94) rotate(-3deg); }
  60%      { transform: translate(50px, -40px) scale(1.03) rotate(4deg); }
  80%      { transform: translate(-20px, -20px) scale(0.97) rotate(-2deg); }
}
@keyframes jdSphereFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  30%      { transform: translate(-50px, -70px) scale(1.1); }
  70%      { transform: translate(40px, -30px) scale(0.9); }
}
@keyframes jdSphereFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(60px, 30px) scale(0.92); }
  50%      { transform: translate(-40px, -50px) scale(1.08); }
  75%      { transform: translate(20px, 40px) scale(0.96); }
}
@keyframes jdSpherePulse {
  0%, 100% { box-shadow: 0 0 40px rgba(168,85,247,0.3), inset -15px -15px 30px rgba(0,0,0,0.4); }
  50%      { box-shadow: 0 0 70px rgba(192,38,211,0.5), inset -15px -15px 30px rgba(0,0,0,0.4); }
}
@keyframes jdStreak {
  0%   { transform: translate(-100%, -100%) rotate(-35deg); opacity: 0; }
  10%  { opacity: 1; }
  90%  { opacity: 1; }
  100% { transform: translate(200%, 200%) rotate(-35deg); opacity: 0; }
}
@keyframes jdTwinkle {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50%      { opacity: 1; transform: scale(1); }
}
@keyframes jdSparkline {
  from { stroke-dashoffset: 300; }
  to   { stroke-dashoffset: 0; }
}
@keyframes jdProfileOpen {
  0%   { opacity: 0; transform: scale(0); }
  60%  { opacity: 1; transform: scale(1.04); }
  80%  { transform: scale(0.97); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes jdProfileClose {
  0%   { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0); }
}
`

/* ═══════════════════════════════════════════════════════════════
   SECTION NAVIGATION
   ═══════════════════════════════════════════════════════════════ */
const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'hearings', label: 'Hearings' },
  { id: 'verdicts', label: 'Verdicts' },
]

const SIDEBAR_W = 200

const SIDEBAR_NAV = [
  { label: 'Bench Dashboard', path: '/judge' },
  { label: 'New Filings', path: '/judge/new-filings' },
  { label: 'My Active Cases', path: '/judge/active-cases' },
  { label: 'Write Judgment', path: '/judge/write-judgment' },
  { label: 'Case Summarizer', path: '/judge/case-summarizer' },
  { label: 'Calendar', path: '/judge/calendar' },
  { label: 'Profile', path: '/judge/profile' },
]

/* ═══════════════════════════════════════════════════════════════
   MOCK DATA
   ═══════════════════════════════════════════════════════════════ */
const MOCK_HEARINGS = [
  { id: 1, time: '10:00 AM', caseNumber: 'CIV/2025/001', petitioner: 'Ravi Kumar', respondent: 'State of Kerala', status: 'SCHEDULED', stage: 'Arguments' },
  { id: 2, time: '11:30 AM', caseNumber: 'CRIM/2025/042', petitioner: 'Public Prosecutor', respondent: 'Suresh Menon', status: 'IN_PROGRESS', stage: 'Cross-examination' },
  { id: 3, time: '02:00 PM', caseNumber: 'FAM/2025/015', petitioner: 'Meera Thomas', respondent: 'Ajay Thomas', status: 'SCHEDULED', stage: 'Mediation' },
  { id: 4, time: '03:30 PM', caseNumber: 'COM/2025/008', petitioner: 'TechCorp Ltd', respondent: 'InnoSoft Pvt Ltd', status: 'SCHEDULED', stage: 'Evidence' },
]

const MOCK_VERDICTS = [
  { id: 1, caseNumber: 'CIV/2024/156', parties: 'Kumar vs State', daysPending: 12, lastHearing: 'Feb 15, 2026', status: 'VERDICT_PENDING' },
  { id: 2, caseNumber: 'CRIM/2024/089', parties: 'Prosecutor vs Nair', daysPending: 5, lastHearing: 'Feb 22, 2026', status: 'VERDICT_PENDING' },
  { id: 3, caseNumber: 'FAM/2025/003', parties: 'Meera vs Ajay', daysPending: 3, lastHearing: 'Feb 24, 2026', status: 'VERDICT_PENDING' },
]

const CASE_DIST = [
  { label: 'Civil', value: 42, color: C.p2 },
  { label: 'Criminal', value: 28, color: C.pink },
  { label: 'Family', value: 18, color: C.amber },
  { label: 'Commercial', value: 12, color: C.teal },
]

const WEEKLY = [14, 22, 18, 25, 20, 8, 0]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const ACTIVITY_FEED = [
  { type: 'success', text: 'Judgment delivered — CIV/2024/156', time: '2m ago', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
  { type: 'info', text: 'New filing assigned: FAM/2025/019', time: '8m ago', icon: <Info sx={{ fontSize: 14 }} /> },
  { type: 'warning', text: 'Verdict pending > 7 days for 2 cases', time: '15m ago', icon: <Warning sx={{ fontSize: 14 }} /> },
  { type: 'error', text: 'Hearing postponed — witness absent', time: '22m ago', icon: <ErrorIcon sx={{ fontSize: 14 }} /> },
  { type: 'info', text: 'Case summary generated by AI', time: '30m ago', icon: <Info sx={{ fontSize: 14 }} /> },
  { type: 'success', text: 'Bail application processed', time: '45m ago', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
]

const FEED_COLORS = {
  success: { color: C.green, bg: C.greenBg },
  info:    { color: C.sky, bg: C.blueBg },
  warning: { color: C.amber, bg: C.amberBg },
  error:   { color: C.red, bg: C.redBg },
}

const STAT_DATA_KEYS = [
  { key: 'pendingCount', label: 'Pending Review', icon: <Timer />, change: -2.1, gradient: G.danger, sparkColor: C.rose, spark: [3, 7, 5, 9, 6, 8, 10] },
  { key: 'todaysHearings', label: 'Hearings Today', icon: <AccountBalance />, change: 12.5, gradient: G.primary, sparkColor: C.p2, spark: [2, 4, 3, 5, 7, 6, 4] },
  { key: 'activeCaseload', label: 'Active Caseload', icon: <FolderOpen />, change: 5.2, gradient: `linear-gradient(135deg, ${C.amber}, ${C.pink})`, sparkColor: C.amber, spark: [8, 6, 9, 7, 10, 8, 11] },
  { key: 'disposedYearly', label: 'Disposed (Year)', icon: <CheckCircle />, change: 18.3, gradient: G.cool, sparkColor: C.sky, spark: [1, 3, 5, 4, 7, 9, 12] },
]

/* ═══════════════════════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════════════════════ */
function useCounter(target, duration = 1800) {
  const [val, setVal] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStarted(true) }, { threshold: 0.3 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  useEffect(() => {
    if (!started) return
    let cur = 0
    const step = target / (duration / 16)
    const id = setInterval(() => {
      cur += step
      if (cur >= target) { setVal(target); clearInterval(id) }
      else setVal(Math.round(cur))
    }, 16)
    return () => clearInterval(id)
  }, [started, target, duration])
  return { ref, display: val.toLocaleString() }
}

/* ═══════════════════════════════════════════════════════════════
   SUB — 3D Glossy Sphere
   ═══════════════════════════════════════════════════════════════ */
function GlowSphere({ size, color, color2, top, left, right, bottom, anim, delay = 0, opacity = 0.85, glow = true }) {
  return (
    <Box sx={{
      position: 'absolute', width: size, height: size, borderRadius: '50%',
      pointerEvents: 'none', top, left, right, bottom,
      animation: `${anim} ${14 + delay * 2}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      opacity,
    }}>
      {glow && <Box sx={{
        position: 'absolute', inset: -size * 0.25, borderRadius: '50%',
        background: `radial-gradient(circle, ${color}40 0%, transparent 60%)`,
        animation: `jdSpherePulse ${5 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }} />}
      <Box sx={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${color2 || color}cc, ${color}99 40%, ${color}55 65%, ${color}22 85%, transparent)`,
        boxShadow: `0 0 ${size * 0.4}px ${color}30, inset -${size * 0.1}px -${size * 0.1}px ${size * 0.25}px rgba(0,0,0,0.4)`,
      }} />
      <Box sx={{
        position: 'absolute', top: '12%', left: '18%',
        width: '35%', height: '30%', borderRadius: '50%',
        background: `radial-gradient(ellipse, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)`,
        transform: 'rotate(-20deg)',
      }} />
      <Box sx={{
        position: 'absolute', bottom: '15%', right: '10%',
        width: '20%', height: '15%', borderRadius: '50%',
        background: `radial-gradient(ellipse, ${color2 || color}40, transparent 70%)`,
      }} />
    </Box>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — Glass Card
   ═══════════════════════════════════════════════════════════════ */
function GlassCard({ children, sx = {}, delay = 0, ...props }) {
  return (
    <Box sx={{
      background: C.glass,
      backdropFilter: 'blur(16px)',
      border: `1px solid ${C.glassB}`,
      borderRadius: '20px',
      animation: `jdFadeUp 0.6s ease both ${delay}s`,
      transition: 'all 0.3s ease',
      '&:hover': {
        background: C.surfaceH,
        border: `1px solid rgba(168,85,247,0.2)`,
        boxShadow: `0 8px 40px rgba(168,85,247,0.08)`,
        transform: 'translateY(-3px)',
      },
      ...sx,
    }} {...props}>
      {children}
    </Box>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — SparkLine
   ═══════════════════════════════════════════════════════════════ */
function SparkLine({ data, color, width = 80, height = 30 }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width
    const y = height - ((v - min) / range) * (height - 4) - 2
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={width} height={height} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={points} fill="none" stroke={color} strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
        style={{ animation: 'jdSparkline 1.5s ease both' }} strokeDasharray="300" />
      <polygon points={`0,${height} ${points} ${width},${height}`}
        fill={`url(#spark-${color.replace('#', '')})`} opacity="0.5" />
    </svg>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — Donut Chart
   ═══════════════════════════════════════════════════════════════ */
function DonutChart({ data, size = 160, thickness = 22 }) {
  const total = data.reduce((a, d) => a + d.value, 0)
  const r = (size - thickness) / 2
  const circ = 2 * Math.PI * r
  let offset = 0
  return (
    <Box sx={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={thickness} />
        {data.map((d, i) => {
          const dash = (d.value / total) * circ
          const gap = circ - dash
          const o = offset
          offset += dash
          return (
            <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none"
              stroke={d.color} strokeWidth={thickness}
              strokeDasharray={`${dash} ${gap}`} strokeDashoffset={-o}
              strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1.2s ease', animation: `jdScaleIn 0.8s ease both ${0.2 + i * 0.15}s` }}
            />
          )
        })}
      </svg>
      <Box sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.text3 }}>Total</Typography>
        <Typography sx={{ fontFamily: FF, fontSize: '1.4rem', fontWeight: 700, color: C.text }}>{total}</Typography>
      </Box>
    </Box>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — Bar Chart
   ═══════════════════════════════════════════════════════════════ */
function BarChartVert({ data, days, visible }) {
  const maxVal = Math.max(...data)
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1.5, height: 160, px: 1 }}>
      {data.map((v, i) => {
        const h = maxVal === 0 ? 0 : (v / maxVal) * 140
        const isToday = i === new Date().getDay() - 1
        return (
          <Tooltip key={i} title={`${days[i]}: ${v}`} arrow>
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
              <Typography sx={{ fontFamily: MONO, fontSize: '0.55rem', color: C.text3, mb: 0.5 }}>{v}</Typography>
              <Box sx={{
                width: '100%', maxWidth: 32, height: h, minHeight: 4,
                borderRadius: '8px 8px 4px 4px',
                background: isToday ? G.primary : `linear-gradient(180deg, ${C.p2}50, ${C.p2}15)`,
                transformOrigin: 'bottom',
                animation: visible ? `jdBarGrow 0.6s ease both ${0.3 + i * 0.08}s` : 'none',
                position: 'relative',
                transition: 'all 0.25s ease',
                ...(isToday ? { boxShadow: `0 0 15px ${C.p2}40` } : {}),
                '&:hover': { background: G.primary, boxShadow: `0 0 15px ${C.p2}40` },
              }}>
                {isToday && (
                  <Box sx={{
                    position: 'absolute', top: -6, left: '50%', transform: 'translateX(-50%)',
                    width: 8, height: 8, borderRadius: '50%', bgcolor: C.p2,
                    animation: 'jdPulse 2s infinite',
                  }} />
                )}
              </Box>
              <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', fontWeight: isToday ? 700 : 400, color: isToday ? C.p2 : C.text3 }}>
                {days[i]}
              </Typography>
            </Box>
          </Tooltip>
        )
      })}
    </Box>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — Stat Card
   ═══════════════════════════════════════════════════════════════ */
function StatCard({ data, statValue, delay, loading }) {
  const { ref, display } = useCounter(statValue, 1800)
  return (
    <Grid item xs={6} md={3}>
      <GlassCard delay={delay}>
        <Box ref={ref} sx={{ p: 3, position: 'relative', overflow: 'hidden' }}>
          <Box sx={{
            position: 'absolute', top: -10, right: -10, width: 80, height: 80, borderRadius: '50%',
            background: data.gradient, opacity: 0.1, filter: 'blur(20px)',
          }} />
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
            <Box sx={{
              width: 48, height: 48, borderRadius: '14px',
              background: data.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: `jdIconPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both ${delay + 0.3}s`,
              boxShadow: `0 4px 20px ${C.p2}30`,
              '& svg': { color: '#fff', fontSize: 22 },
            }}>
              {data.icon}
            </Box>
            <SparkLine data={data.spark} color={data.sparkColor} />
          </Box>
          {loading ? (
            <Skeleton variant="rectangular" height={40} sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
          ) : (
            <>
              <Typography sx={{
                fontFamily: FF, fontSize: '2.2rem', fontWeight: 700,
                color: C.text, lineHeight: 1, letterSpacing: '-0.03em',
                animation: `jdCountUp 0.5s ease both ${delay + 0.3}s`,
              }}>
                {display}
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, fontWeight: 500 }}>
                  {data.label}
                </Typography>
                <Box sx={{
                  display: 'flex', alignItems: 'center', gap: 0.5,
                  px: 1, py: 0.3, borderRadius: '10px',
                  bgcolor: data.change > 0 ? C.greenBg : C.redBg,
                }}>
                  {data.change > 0
                    ? <ArrowUpward sx={{ fontSize: 12, color: C.green }} />
                    : <ArrowDownward sx={{ fontSize: 12, color: C.red }} />}
                  <Typography sx={{
                    fontFamily: MONO, fontSize: '0.7rem', fontWeight: 600,
                    color: data.change > 0 ? C.green : C.red,
                  }}>
                    {Math.abs(data.change)}%
                  </Typography>
                </Box>
              </Box>
            </>
          )}
        </Box>
      </GlassCard>
    </Grid>
  )
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function JudgeDashboardTest() {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeSection, setActiveSection] = useState('overview')
  const [showTop, setShowTop] = useState(false)
  const [stats, setStats] = useState({ pendingCount: 0, todaysHearings: 0, activeCaseload: 0, disposedYearly: 0 })
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // Profile popup
  const [profileOpen, setProfileOpen] = useState(false)
  const [profileClosing, setProfileClosing] = useState(false)
  const avatarRef = useRef(null)
  const profileRef = useRef(null)

  const toggleProfile = () => {
    if (profileOpen) {
      setProfileClosing(true)
      setTimeout(() => { setProfileOpen(false); setProfileClosing(false) }, 280)
    } else {
      setProfileOpen(true)
    }
  }

  useEffect(() => {
    if (!profileOpen) return
    const close = () => {
      setProfileClosing(true)
      setTimeout(() => { setProfileOpen(false); setProfileClosing(false) }, 280)
    }
    const handleClickOutside = (e) => {
      if (
        profileRef.current && !profileRef.current.contains(e.target) &&
        avatarRef.current && !avatarRef.current.contains(e.target)
      ) close()
    }
    const handleScroll = () => close()
    document.addEventListener('mousedown', handleClickOutside)
    window.addEventListener('scroll', handleScroll)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [profileOpen])

  // Live feed
  const [feed, setFeed] = useState(ACTIVITY_FEED.slice(0, 4))
  const feedIdx = useRef(0)
  useEffect(() => {
    const id = setInterval(() => {
      feedIdx.current = (feedIdx.current + 1) % ACTIVITY_FEED.length
      const item = ACTIVITY_FEED[feedIdx.current]
      setFeed(prev => [{ ...item, id: Date.now() }, ...prev].slice(0, 5))
    }, 4500)
    return () => clearInterval(id)
  }, [])

  // Intersection observer for active section
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  // Show/hide back-to-top
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Fetch stats
  useEffect(() => { fetchStats() }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const res = await api.get('/judge/stats')
      if (res.data.success) setStats(res.data.stats)
    } catch (err) {
      console.error('Error fetching judge stats:', err)
    } finally {
      setLoading(false)
    }
  }

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  const handleLogout = () => { localStorage.clear(); navigate('/login') }

  const getStatusStyle = (status) => {
    if (status === 'IN_PROGRESS') return { color: C.p2, bg: C.violetBg, label: 'In Progress' }
    if (status === 'SCHEDULED') return { color: C.sky, bg: C.blueBg, label: 'Scheduled' }
    return { color: C.text3, bg: C.surface, label: status }
  }

  return (
    <Box sx={{ minHeight: '100vh', background: G.bg, fontFamily: FF, position: 'relative', overflow: 'hidden' }}>
      <style>{KEYFRAMES}</style>

      {/* ═══ ANIMATED BACKGROUND ═══ */}
      <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        {/* Ambient gradient wash */}
        <Box sx={{
          position: 'absolute', inset: 0,
          background: `
            radial-gradient(ellipse 60% 50% at 15% 20%, ${C.p1}18 0%, transparent 100%),
            radial-gradient(ellipse 50% 40% at 85% 30%, ${C.p3}12 0%, transparent 100%),
            radial-gradient(ellipse 60% 50% at 50% 80%, ${C.pink}10 0%, transparent 100%)
          `,
        }} />

        {/* Main 3D glossy spheres */}
        <GlowSphere size={260} color={C.p1} color2={C.p2} top="3%" right="8%" anim="jdSphereFloat1" delay={0} />
        <GlowSphere size={180} color={C.p2} color2={C.pink} top="15%" left="-3%" anim="jdSphereFloat2" delay={1.5} />
        <GlowSphere size={340} color={C.pink} color2={C.p1} top="40%" right="-5%" anim="jdSphereFloat3" delay={0.8} opacity={0.7} />
        <GlowSphere size={120} color={C.p3} color2={C.p2} top="55%" left="5%" anim="jdSphereFloat1" delay={3} />
        <GlowSphere size={200} color={C.p2} color2="#d946ef" top="75%" left="15%" anim="jdSphereFloat2" delay={2} opacity={0.65} />
        <GlowSphere size={90} color={C.pink} color2={C.p1} top="30%" left="40%" anim="jdSphereFloat3" delay={4} opacity={0.5} />
        <GlowSphere size={60} color={C.p2} color2={C.p3} top="70%" right="20%" anim="jdSphereFloat1" delay={5} opacity={0.6} glow={false} />
        <GlowSphere size={45} color={C.pink} top="20%" left="55%" anim="jdSphereFloat2" delay={6} opacity={0.45} glow={false} />

        {/* Animated diagonal light streaks */}
        {[0, 1, 2, 3, 4].map(i => (
          <Box key={`streak-${i}`} sx={{
            position: 'absolute',
            top: `${5 + i * 20}%`, left: 0,
            width: '150%', height: '1px',
            background: `linear-gradient(90deg, transparent 0%, ${i % 2 === 0 ? C.p2 : C.pink}60 30%, rgba(255,255,255,0.5) 50%, ${i % 2 === 0 ? C.pink : C.p2}60 70%, transparent 100%)`,
            transform: 'rotate(-35deg)', transformOrigin: '0 0',
            animation: `jdStreak ${6 + i * 2}s linear infinite`,
            animationDelay: `${i * 3}s`,
            opacity: 0,
          }} />
        ))}

        {/* Tiny star particles */}
        {Array.from({ length: 25 }, (_, i) => (
          <Box key={`star-${i}`} sx={{
            position: 'absolute',
            top: `${Math.sin(i * 1.7) * 45 + 50}%`,
            left: `${Math.cos(i * 2.3) * 45 + 50}%`,
            width: i % 4 === 0 ? 3 : 2,
            height: i % 4 === 0 ? 3 : 2,
            borderRadius: '50%',
            bgcolor: i % 3 === 0 ? C.p2 : i % 3 === 1 ? C.pink : '#fff',
            animation: `jdTwinkle ${2 + (i % 5) * 0.8}s ease-in-out infinite`,
            animationDelay: `${(i * 0.7) % 8}s`,
          }} />
        ))}

        {/* Dot grid overlay */}
        <Box sx={{
          position: 'absolute', inset: 0, opacity: 0.012,
          backgroundImage: `radial-gradient(circle, ${C.text} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
      </Box>

      {/* ═══ FLOATING NAV LABELS — readable text, grow on hover ═══ */}
      <Box sx={{
        position: 'fixed', left: 22, top: '50%', transform: 'translateY(-50%)',
        zIndex: 150, display: 'flex', flexDirection: 'column', gap: 0.4,
      }}>
        {SIDEBAR_NAV.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/judge' && location.pathname === '/judge/dashboard-test')
          return (
            <Typography
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                fontFamily: FF, cursor: 'pointer',
                fontWeight: isActive ? 600 : 500,
                fontSize: isActive ? '0.88rem' : '0.78rem',
                color: isActive ? C.p2 : C.text3,
                textShadow: isActive ? `0 0 20px ${C.p2}40` : 'none',
                letterSpacing: '0.01em', whiteSpace: 'nowrap',
                py: 0.6, px: 0.5, borderRadius: '6px',
                transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
                transformOrigin: 'left center',
                '&:hover': {
                  fontSize: '1.15rem', fontWeight: 600,
                  color: isActive ? C.p2 : C.text,
                  letterSpacing: '-0.01em',
                  textShadow: `0 0 24px ${C.p2}50`,
                  pl: 1,
                },
              }}
            >
              {item.label}
            </Typography>
          )
        })}
        <Typography
          onClick={handleLogout}
          sx={{
            fontFamily: FF, fontWeight: 500, cursor: 'pointer',
            fontSize: '0.78rem', color: C.text3,
            letterSpacing: '0.01em',
            py: 0.6, px: 0.5, borderRadius: '6px',
            mt: 1,
            transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
            transformOrigin: 'left center',
            '&:hover': {
              fontSize: '1.15rem', fontWeight: 600,
              color: C.red,
              letterSpacing: '-0.01em',
              textShadow: `0 0 24px ${C.red}35`,
              pl: 1,
            },
          }}
        >
          Logout
        </Typography>
      </Box>

      {/* ═══ FLOATING TOP-RIGHT ACTIONS ═══ */}
      <Box sx={{
        position: 'fixed', top: 20, right: 24, zIndex: 100,
        display: 'flex', alignItems: 'center', gap: 1.5,
        animation: 'jdNavSlide 0.5s ease both',
      }}>
        <Tooltip title="Refresh">
          <IconButton onClick={fetchStats} sx={{ color: C.text3, '&:hover': { color: C.p2 } }}>
            <Refresh sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
        <IconButton sx={{ color: C.text3, '&:hover': { color: C.text } }}>
          <Badge badgeContent={3} sx={{
            '& .MuiBadge-badge': {
              bgcolor: C.pink, color: '#fff', fontSize: '0.55rem',
              fontFamily: MONO, fontWeight: 700, minWidth: 15, height: 15,
            }
          }}>
            <Notifications sx={{ fontSize: 18 }} />
          </Badge>
        </IconButton>
        <Avatar ref={avatarRef} onClick={toggleProfile} sx={{
          width: 32, height: 32, cursor: 'pointer',
          background: G.primary, fontFamily: FF, fontSize: '0.8rem', fontWeight: 700,
          '&:hover': { boxShadow: `0 0 15px ${C.p2}40` },
        }}>
          {user.full_name?.charAt(0) || user.name?.charAt(0) || 'J'}
        </Avatar>
      </Box>

      {/* ═══ PROFILE POPUP ═══ */}
      {profileOpen && (
        <Box
          ref={profileRef}
          sx={{
            position: 'fixed',
            top: 60,
            right: 24,
            width: 330,
            zIndex: 200,
            borderRadius: '20px',
            background: C.glass,
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: `1px solid ${C.glassB}`,
            boxShadow: `0 20px 60px rgba(0,0,0,0.45), 0 0 40px ${C.p2}10`,
            transformOrigin: 'top right',
            animation: profileClosing
              ? 'jdProfileClose 0.28s ease forwards'
              : 'jdProfileOpen 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
            overflow: 'hidden',
          }}
        >
          {/* Header — glass header with gradient accent line */}
          <Box sx={{
            px: 3, pt: 2.5, pb: 3,
            borderBottom: `1px solid ${C.glassB}`,
            bgcolor: 'rgba(255,255,255,0.02)',
            textAlign: 'center',
            position: 'relative',
            '&::before': {
              content: '""', position: 'absolute', top: 0, left: 0, right: 0,
              height: 3,
              background: G.primary,
              borderRadius: '20px 20px 0 0',
            },
          }}>
            <Avatar sx={{
              width: 52, height: 52, mx: 'auto', mb: 1.5,
              background: G.primary,
              fontFamily: FF, fontSize: '1.3rem', fontWeight: 700, color: '#fff',
              boxShadow: `0 4px 20px ${C.p2}30`,
            }}>
              {user.full_name?.charAt(0) || user.name?.charAt(0) || 'J'}
            </Avatar>
            <Typography sx={{
              fontFamily: FF, fontSize: '1rem', fontWeight: 700,
              color: C.text, mb: 0.5, letterSpacing: '-0.01em',
            }}>
              {user.full_name || user.name || 'Judge'}
            </Typography>
            <Box sx={{
              display: 'inline-block',
              fontFamily: FF, fontSize: '0.68rem', fontWeight: 600,
              color: C.p2,
              bgcolor: C.violetBg,
              borderRadius: '8px', px: 1.2, py: 0.35,
            }}>
              {user.role || 'JUDGE'}
            </Box>
          </Box>

          {/* Detail rows */}
          <Box sx={{ px: 2.5, py: 2 }}>
            {[
              { label: 'Email', value: user.email },
              { label: 'User ID', value: user.id ? `#${user.id}` : '—' },
              { label: 'Status', value: user.is_verified ? 'Verified' : 'Unverified', color: user.is_verified ? C.green : C.amber },
            ].map((row, i) => (
              <Box key={row.label} sx={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                py: 1,
                px: 1.5,
                mb: 0.5,
                borderRadius: '12px',
                bgcolor: C.surface,
                border: `1px solid transparent`,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: C.surfaceH,
                  borderColor: `${C.p2}20`,
                },
              }}>
                <Typography sx={{
                  fontFamily: FF, fontSize: '0.72rem', fontWeight: 600,
                  color: C.text3, textTransform: 'uppercase', letterSpacing: '0.06em',
                }}>
                  {row.label}
                </Typography>
                <Typography sx={{
                  fontFamily: MONO, fontSize: '0.75rem', fontWeight: 600,
                  color: row.color || C.text,
                }}>
                  {row.value || '—'}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Logout button */}
          <Box sx={{ px: 2.5, pb: 2.5 }}>
            <Box
              onClick={handleLogout}
              sx={{
                py: 1, borderRadius: '12px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
                bgcolor: C.redBg,
                border: `1px solid rgba(248,113,113,0.15)`,
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: 'rgba(248,113,113,0.18)',
                  borderColor: 'rgba(248,113,113,0.3)',
                  transform: 'translateY(-1px)',
                  boxShadow: `0 4px 16px rgba(248,113,113,0.1)`,
                },
              }}
            >
              <Logout sx={{ fontSize: 15, color: C.red }} />
              <Typography sx={{
                fontFamily: FF, fontSize: '0.78rem', fontWeight: 600,
                color: C.red,
              }}>
                Logout
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      {/* ═══ SCROLLABLE CONTENT ═══ */}
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 1200, mx: 'auto', px: 3 }}>

        {/* ─── SECTION: Overview ─── */}
        <Box id="overview" sx={{ pt: '60px', pb: 6 }}>
          {/* Hero welcome */}
          <Box sx={{ mb: 5, animation: 'jdFadeUp 0.6s ease both' }}>
            <Typography sx={{
              fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
              color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1.5,
            }}>
              Judge Dashboard
            </Typography>
            <Typography sx={{
              fontFamily: FF, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700,
              color: C.text, lineHeight: 1.1, letterSpacing: '-0.03em', mb: 1.5,
            }}>
              Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'},{' '}
              <Box component="span" sx={{
                background: G.hero, backgroundSize: '300% 300%',
                animation: 'jdShimmer 4s ease infinite',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                {user.full_name || 'Justice'}
              </Box>
            </Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '1rem', color: C.text3, maxWidth: 550 }}>
              You have <strong style={{ color: C.text }}>{stats.todaysHearings}</strong> hearings today
              and <strong style={{ color: C.amber }}>{stats.pendingCount}</strong> cases pending review.
              Scroll through sections or use navigation above.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, mt: 3 }}>
              <Button onClick={() => navigate('/judge/active-cases')} sx={{
                fontFamily: FF, fontWeight: 600, fontSize: '0.82rem',
                background: G.primary, color: '#fff', borderRadius: '12px',
                textTransform: 'none', px: 3, py: 1,
                boxShadow: `0 4px 24px ${C.p2}30`,
                '&:hover': { boxShadow: `0 6px 32px ${C.p2}50` },
              }}>
                Open Courtroom
              </Button>
              <Button onClick={() => navigate('/judge/write-judgment')} sx={{
                fontFamily: FF, fontWeight: 600, fontSize: '0.82rem',
                color: C.text, border: `1px solid ${C.glassB}`,
                borderRadius: '12px', textTransform: 'none', px: 3, py: 1,
                backdropFilter: 'blur(8px)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.05)', borderColor: `${C.p2}40` },
              }}>
                Write Judgment
              </Button>
            </Box>
          </Box>

          {/* Stat cards */}
          <Grid container spacing={2.5}>
            {STAT_DATA_KEYS.map((d, i) => (
              <StatCard key={d.key} data={d} statValue={stats[d.key]} delay={0.15 + i * 0.1} loading={loading} />
            ))}
          </Grid>
        </Box>

        {/* ─── SECTION: Analytics ─── */}
        <Box id="analytics" sx={{ py: 8 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Analytics</Typography>
          <Typography sx={{
            fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
            color: C.text, mb: 4, letterSpacing: '-0.02em',
          }}>Activity & Caseload</Typography>

          <Grid container spacing={2.5}>
            {/* Donut Chart */}
            <Grid item xs={12} md={4}>
              <GlassCard delay={0.1} sx={{ p: 3, height: '100%' }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 0.5 }}>
                  Caseload by Type
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mb: 2.5 }}>
                  Active bench distribution
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2.5 }}>
                  <DonutChart data={CASE_DIST} />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, width: '100%' }}>
                    {CASE_DIST.map((d, i) => (
                      <Box key={i} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: d.color, boxShadow: `0 0 6px ${d.color}40` }} />
                          <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text2 }}>{d.label}</Typography>
                        </Box>
                        <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', fontWeight: 600, color: C.text }}>{d.value}%</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </GlassCard>
            </Grid>

            {/* Live feed */}
            <Grid item xs={12} md={4}>
              <GlassCard delay={0.2} sx={{ p: 3, height: '100%' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text }}>
                    Live Activity
                  </Typography>
                  <Box sx={{
                    display: 'flex', alignItems: 'center', gap: 0.5,
                    bgcolor: C.greenBg, borderRadius: '8px', px: 0.8, py: 0.3,
                  }}>
                    <FiberManualRecord sx={{ fontSize: 7, color: C.green, animation: 'jdPulse 1.5s infinite' }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', fontWeight: 600, color: C.green }}>LIVE</Typography>
                  </Box>
                </Box>
                <Stack spacing={1}>
                  {feed.map((item, i) => {
                    const fc = FEED_COLORS[item.type]
                    return (
                      <Box key={item.id || i} sx={{
                        display: 'flex', alignItems: 'flex-start', gap: 1.5,
                        p: 1.2, borderRadius: '10px', bgcolor: fc.bg,
                        animation: i === 0 ? 'jdSlideIn 0.3s ease both' : 'none',
                      }}>
                        <Box sx={{ color: fc.color, mt: 0.2 }}>{item.icon}</Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.74rem', color: C.text, lineHeight: 1.35 }}>{item.text}</Typography>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.text3, mt: 0.25 }}>{item.time}</Typography>
                        </Box>
                      </Box>
                    )
                  })}
                </Stack>
              </GlassCard>
            </Grid>

            {/* Weekly bar chart */}
            <Grid item xs={12} md={4}>
              <GlassCard delay={0.3} sx={{ p: 3, height: '100%' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                  <Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text }}>
                      Weekly Hearings
                    </Typography>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
                      This week's courtroom activity
                    </Typography>
                  </Box>
                  <Box sx={{
                    px: 1.5, py: 0.5, borderRadius: '8px',
                    border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.65rem', color: C.text3,
                  }}>
                    Feb 2026
                  </Box>
                </Box>
                <BarChartVert data={WEEKLY} days={DAYS} visible={true} />
              </GlassCard>
            </Grid>
          </Grid>
        </Box>

        {/* ─── SECTION: Hearings ─── */}
        <Box id="hearings" sx={{ py: 8 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Schedule</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
            <Typography sx={{
              fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
              color: C.text, letterSpacing: '-0.02em',
            }}>Today's Cause List</Typography>
            <Box sx={{
              display: 'flex', alignItems: 'center', gap: 0.5,
              px: 1.5, py: 0.5, borderRadius: '8px',
              border: `1px solid ${C.glassB}`,
            }}>
              <AccessTime sx={{ fontSize: 14, color: C.text3 }} />
              <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text2 }}>
                {MOCK_HEARINGS.length} hearings • {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              </Typography>
            </Box>
          </Box>

          <GlassCard delay={0.1} sx={{ overflow: 'hidden' }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    {['Time', 'Case Number', 'Petitioner', 'Respondent', 'Stage', 'Status', ''].map(h => (
                      <TableCell key={h} sx={{
                        fontFamily: FF, fontSize: '0.68rem', fontWeight: 700, color: C.text3,
                        textTransform: 'uppercase', letterSpacing: '0.08em',
                        borderBottom: `1px solid ${C.glassB}`, py: 1.8,
                        bgcolor: 'rgba(168,85,247,0.04)',
                      }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {MOCK_HEARINGS.map((h, i) => {
                    const st = getStatusStyle(h.status)
                    return (
                      <TableRow key={h.id} sx={{
                        animation: `jdFadeUp 0.4s ease both ${0.2 + i * 0.06}s`,
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' },
                        '& td': { borderBottom: `1px solid ${C.glassB}`, py: 2 },
                      }}>
                        <TableCell>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.p2, fontWeight: 600 }}>
                            {h.time}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text, fontWeight: 600 }}>
                            {h.caseNumber}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{h.petitioner}</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{h.respondent}</Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{
                            display: 'inline-block', px: 1, py: 0.2, borderRadius: '6px',
                            fontFamily: FF, fontSize: '0.65rem', fontWeight: 600,
                            color: C.text2, bgcolor: C.surface, border: `1px solid ${C.glassB}`,
                          }}>
                            {h.stage}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{
                            display: 'inline-flex', alignItems: 'center', gap: 0.5,
                            px: 1, py: 0.3, borderRadius: '6px',
                            fontFamily: MONO, fontSize: '0.6rem', fontWeight: 700,
                            color: st.color, bgcolor: st.bg,
                          }}>
                            <FiberManualRecord sx={{ fontSize: 6 }} />
                            {st.label}
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Button size="small" onClick={() => navigate(`/judge/active-cases?hearing=${h.id}`)}
                            sx={{
                              fontFamily: FF, fontSize: '0.65rem', fontWeight: 600,
                              color: C.p2, textTransform: 'none', minWidth: 'auto',
                              '&:hover': { bgcolor: C.violetBg },
                            }}>
                            <PlayArrow sx={{ fontSize: 14, mr: 0.3 }} /> Start
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassCard>
        </Box>

        {/* ─── SECTION: Verdicts ─── */}
        <Box id="verdicts" sx={{ py: 8, pb: 12 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Judgments</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
            <Typography sx={{
              fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
              color: C.text, letterSpacing: '-0.02em',
            }}>Pending Verdicts</Typography>
            <Box sx={{
              display: 'flex', alignItems: 'center', gap: 0.5,
              px: 1.5, py: 0.5, borderRadius: '8px',
              bgcolor: C.amberBg,
            }}>
              <Warning sx={{ fontSize: 14, color: C.amber }} />
              <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.amber, fontWeight: 600 }}>
                {MOCK_VERDICTS.filter(v => v.daysPending > 7).length} OVERDUE
              </Typography>
            </Box>
          </Box>

          <Grid container spacing={2.5}>
            {MOCK_VERDICTS.map((v, i) => {
              const isUrgent = v.daysPending > 7
              return (
                <Grid item xs={12} sm={6} md={4} key={v.id}>
                  <GlassCard delay={0.1 + i * 0.1} sx={{ overflow: 'hidden' }}>
                    <Box sx={{ p: 3, position: 'relative' }}>
                      {isUrgent && (
                        <Box sx={{
                          position: 'absolute', top: -10, right: -10, width: 80, height: 80,
                          borderRadius: '50%', background: `${C.red}08`, filter: 'blur(15px)',
                        }} />
                      )}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Typography sx={{ fontFamily: MONO, fontSize: '0.78rem', fontWeight: 700, color: C.text }}>
                          {v.caseNumber}
                        </Typography>
                        {isUrgent && (
                          <Box sx={{
                            px: 1, py: 0.3, borderRadius: '6px',
                            bgcolor: C.redBg, animation: 'jdWiggle 2s ease-in-out infinite',
                          }}>
                            <Typography sx={{ fontFamily: MONO, fontSize: '0.55rem', fontWeight: 700, color: C.red }}>
                              URGENT
                            </Typography>
                          </Box>
                        )}
                      </Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text2, mb: 2 }}>
                        {v.parties}
                      </Typography>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2.5 }}>
                        <Box>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.textD }}>Days Pending</Typography>
                          <Typography sx={{
                            fontFamily: MONO, fontSize: '1rem', fontWeight: 700,
                            color: isUrgent ? C.red : C.amber,
                          }}>
                            {v.daysPending}
                          </Typography>
                        </Box>
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.textD }}>Last Hearing</Typography>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', fontWeight: 500, color: C.text2 }}>
                            {v.lastHearing}
                          </Typography>
                        </Box>
                      </Box>
                      <Button fullWidth size="small"
                        onClick={() => navigate(`/judge/write-judgment?case=${v.id}`)}
                        sx={{
                          fontFamily: FF, fontSize: '0.72rem', fontWeight: 600,
                          background: isUrgent ? G.danger : G.primary,
                          color: '#fff', borderRadius: '12px', textTransform: 'none', py: 1,
                          boxShadow: `0 4px 16px ${isUrgent ? C.red : C.p2}25`,
                          '&:hover': { filter: 'brightness(1.15)', boxShadow: `0 6px 24px ${isUrgent ? C.red : C.p2}40` },
                        }}>
                        <Edit sx={{ fontSize: 14, mr: 0.5 }} /> Write Verdict
                      </Button>
                    </Box>
                  </GlassCard>
                </Grid>
              )
            })}
          </Grid>

          {/* Urgent verdicts alert banner */}
          {MOCK_VERDICTS.some(v => v.daysPending > 7) && (
            <Box sx={{
              mt: 4, p: 2.5, borderRadius: '16px',
              bgcolor: C.amberBg, border: `1px solid ${C.amber}20`,
              display: 'flex', alignItems: 'center', gap: 2,
              animation: 'jdFadeUp 0.5s ease both 0.4s',
            }}>
              <Warning sx={{ color: C.amber, fontSize: 20 }} />
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>
                  Overdue Verdicts Require Attention
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
                  {MOCK_VERDICTS.filter(v => v.daysPending > 7).length} case(s) have pending verdicts beyond 7 days. Please prioritize.
                </Typography>
              </Box>
              <Button onClick={() => navigate('/judge/write-judgment')} sx={{
                fontFamily: FF, fontWeight: 600, fontSize: '0.72rem', ml: 'auto',
                color: C.amber, border: `1px solid ${C.amber}40`, borderRadius: '10px',
                textTransform: 'none', whiteSpace: 'nowrap',
                '&:hover': { bgcolor: `${C.amber}15`, borderColor: C.amber },
              }}>
                Write Now
              </Button>
            </Box>
          )}
        </Box>

      </Box>

      {/* ═══ BACK TO TOP BUTTON ═══ */}
      <Box
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        sx={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 50,
          width: 44, height: 44, borderRadius: '14px',
          background: G.primary, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 24px ${C.p2}40`,
          opacity: showTop ? 1 : 0, pointerEvents: showTop ? 'auto' : 'none',
          transform: showTop ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.3s ease',
          '&:hover': { boxShadow: `0 6px 32px ${C.p2}60`, transform: showTop ? 'translateY(-3px)' : 'translateY(20px)' },
        }}
      >
        <KeyboardArrowUp sx={{ color: '#fff', fontSize: 22 }} />
      </Box>
    </Box>
  )
}
