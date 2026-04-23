import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Typography, Grid, TextField, Button, IconButton,
  Avatar, Stack, Tooltip, Badge,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions,
} from '@mui/material'
import {
  TrendingUp, People, Gavel, AccountBalance, Edit, Delete,
  Visibility, Search, Add, ArrowUpward, ArrowDownward,
  FiberManualRecord, PersonAdd, Description,
  Dashboard as DashboardIcon, Security, Settings, History,
  Logout, Notifications, ChevronLeft, ChevronRight, Palette,
  Speed, BarChart, Storage, CalendarMonth,
  KeyboardCommandKey, CheckCircle, Close as CloseIcon,
  Warning, Error as ErrorIcon, Info, AccessTime,
  AutoAwesome, Circle, KeyboardArrowUp
} from '@mui/icons-material'

/* ═══════════════════════════════════════════════════════════════
   FONTS
   ═══════════════════════════════════════════════════════════════ */
const FF = "'Space Grotesk', sans-serif"
const MONO = "'JetBrains Mono', monospace"

/* ═══════════════════════════════════════════════════════════════
   COLOR SYSTEM — Cosmic Purple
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
}

/* ═══════════════════════════════════════════════════════════════
   CSS KEYFRAMES
   ═══════════════════════════════════════════════════════════════ */
const KEYFRAMES = `
@keyframes d2Float1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(30px, -40px) scale(1.05); }
  50%      { transform: translate(-20px, -70px) scale(0.95); }
  75%      { transform: translate(40px, -30px) scale(1.02); }
}
@keyframes d2Float2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(-40px, -50px) scale(1.08); }
  66%      { transform: translate(30px, -20px) scale(0.93); }
}
@keyframes d2Float3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(-50px, 30px) scale(1.1); }
}
@keyframes d2FadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes d2FadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes d2SlideIn {
  from { opacity: 0; transform: translateX(-30px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes d2ScaleIn {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes d2CountUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes d2Shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes d2IconPop {
  0%   { transform: scale(0) rotate(-20deg); opacity: 0; }
  60%  { transform: scale(1.2) rotate(5deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes d2BarGrow {
  from { transform: scaleY(0); }
  to   { transform: scaleY(1); }
}
@keyframes d2Pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.4; }
}
@keyframes d2Glow {
  0%, 100% { box-shadow: 0 0 20px rgba(168,85,247,0.3); }
  50%      { box-shadow: 0 0 40px rgba(168,85,247,0.6); }
}
@keyframes d2DiagMove {
  from { transform: translateX(-100%) translateY(-100%); }
  to   { transform: translateX(100%) translateY(100%); }
}
@keyframes d2NavSlide {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes d2CalCell {
  from { opacity: 0; transform: scale(0.8) translateY(8px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes d2CalMonth {
  from { opacity: 0; transform: translateX(var(--dir, 20px)); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes d2GavelDrop {
  0%   { transform: scale(0) rotate(-25deg); }
  60%  { transform: scale(1.2) rotate(5deg); }
  100% { transform: scale(1) rotate(0); }
}
@keyframes d2DialogIn {
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes d2HearingIn {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes d2ScrollHint {
  0%, 100% { opacity: 0.4; transform: translateY(0); }
  50%      { opacity: 1; transform: translateY(6px); }
}
@keyframes d2OrbPulse {
  0%, 100% { opacity: 0.6; }
  50%      { opacity: 0.9; }
}
@keyframes d2Streak {
  0%   { transform: translate(-100%, -100%) rotate(-35deg); opacity: 0; }
  10%  { opacity: 1; }
  90%  { opacity: 1; }
  100% { transform: translate(200%, 200%) rotate(-35deg); opacity: 0; }
}
@keyframes d2Twinkle {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50%      { opacity: 1; transform: scale(1); }
}
@keyframes d2SphereFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
  20%      { transform: translate(40px, -60px) scale(1.06) rotate(5deg); }
  40%      { transform: translate(-30px, -90px) scale(0.94) rotate(-3deg); }
  60%      { transform: translate(50px, -40px) scale(1.03) rotate(4deg); }
  80%      { transform: translate(-20px, -20px) scale(0.97) rotate(-2deg); }
}
@keyframes d2SphereFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  30%      { transform: translate(-50px, -70px) scale(1.1); }
  70%      { transform: translate(40px, -30px) scale(0.9); }
}
@keyframes d2SphereFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(60px, 30px) scale(0.92); }
  50%      { transform: translate(-40px, -50px) scale(1.08); }
  75%      { transform: translate(20px, 40px) scale(0.96); }
}
@keyframes d2SpherePulse {
  0%, 100% { box-shadow: 0 0 40px rgba(168,85,247,0.3), inset -15px -15px 30px rgba(0,0,0,0.4); }
  50%      { box-shadow: 0 0 70px rgba(192,38,211,0.5), inset -15px -15px 30px rgba(0,0,0,0.4); }
}
`

/* ═══════════════════════════════════════════════════════════════
   SECTION NAVIGATION
   ═══════════════════════════════════════════════════════════════ */
const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'users', label: 'Users' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'distribution', label: 'Distribution' },
  { id: 'actions', label: 'Actions' },
]

/* ═══════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════ */
const STAT_DATA = [
  { label: 'Total Users', value: 12847, icon: <People />, change: 12.5, gradient: `linear-gradient(135deg, ${C.p2}, ${C.p1})` },
  { label: 'Active Cases', value: 3842, icon: <Gavel />, change: 5.2, gradient: `linear-gradient(135deg, ${C.p4}, ${C.p3})` },
  { label: 'Hearings Today', value: 284, icon: <AccountBalance />, change: -2.1, gradient: `linear-gradient(135deg, ${C.pink}, ${C.rose})` },
  { label: 'System Uptime', value: 99.97, suffix: '%', icon: <Speed />, change: 0.3, gradient: `linear-gradient(135deg, ${C.teal}, ${C.emerald})` },
]

const USERS_DATA = [
  { id: 1, name: 'Adv. Priya Menon', email: 'priya@mail.com', role: 'LAWYER', status: 'active', cases: 47, activity: 92, date: 'Dec 10, 2025' },
  { id: 2, name: 'Justice K.R. Nair', email: 'krnair@court.in', role: 'JUDGE', status: 'active', cases: 156, activity: 88, date: 'Nov 22, 2025' },
  { id: 3, name: 'Rajan Thomas', email: 'rajan@mail.com', role: 'CIVILIAN', status: 'pending', cases: 2, activity: 34, date: 'Jan 5, 2026' },
  { id: 4, name: 'Admin Suresh', email: 'suresh@court.in', role: 'ADMIN', status: 'active', cases: 0, activity: 100, date: 'Sep 15, 2025' },
  { id: 5, name: 'Adv. Kapil Sharma', email: 'kapil@lawfirm.in', role: 'LAWYER', status: 'active', cases: 63, activity: 78, date: 'Feb 1, 2026' },
]

const ROLE_COLORS = {
  ADMIN:    { color: C.pink, bg: 'rgba(236,72,153,0.15)' },
  JUDGE:    { color: C.amber, bg: 'rgba(251,191,36,0.12)' },
  LAWYER:   { color: C.sky, bg: 'rgba(56,189,248,0.12)' },
  CIVILIAN: { color: C.text3, bg: 'rgba(123,106,158,0.15)' },
}

const ACTIVITY_FEED = [
  { type: 'success', text: 'Case #4821 verdict delivered', time: '2m ago', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
  { type: 'info', text: 'New lawyer registration: Adv. Meera K.', time: '5m ago', icon: <Info sx={{ fontSize: 14 }} /> },
  { type: 'warning', text: '3 hearings rescheduled for tomorrow', time: '12m ago', icon: <Warning sx={{ fontSize: 14 }} /> },
  { type: 'error', text: 'Document upload failed: Case #3917', time: '18m ago', icon: <ErrorIcon sx={{ fontSize: 14 }} /> },
  { type: 'info', text: 'System backup completed successfully', time: '25m ago', icon: <Info sx={{ fontSize: 14 }} /> },
  { type: 'success', text: 'Lawyer Adv. Sharma verified', time: '32m ago', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
]

const SYSTEM_METRICS = [
  { label: 'CPU Load', value: 23, color: C.p2 },
  { label: 'Memory', value: 67, color: C.pink },
  { label: 'Storage', value: 45, color: C.teal },
  { label: 'Network', value: 12, color: C.sky },
]

const CASE_DISTRIBUTION = [
  { label: 'Civil', value: 38, color: C.p2 },
  { label: 'Criminal', value: 27, color: C.pink },
  { label: 'Family', value: 18, color: C.amber },
  { label: 'Commercial', value: 12, color: C.teal },
  { label: 'Other', value: 5, color: C.text3 },
]

const WEEKLY_ACTIVITY = [65, 42, 78, 55, 89, 72, 94]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const FEED_COLORS = {
  success: { color: C.green, bg: C.greenBg },
  info:    { color: C.sky, bg: C.blueBg },
  warning: { color: C.amber, bg: C.amberBg },
  error:   { color: C.red, bg: C.redBg },
}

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
      else setVal(Math.round(cur * 100) / 100)
    }, 16)
    return () => clearInterval(id)
  }, [started, target, duration])
  const display = typeof target === 'number' && target % 1 !== 0 ? val.toFixed(2) : Math.round(val)
  return { ref, display: typeof display === 'number' ? display.toLocaleString() : display }
}

/* ═══════════════════════════════════════════════════════════════
   SUB — 3D Glossy Sphere (like reference image)
   ═══════════════════════════════════════════════════════════════ */
function GlowSphere({ size, color, color2, top, left, right, bottom, anim, delay = 0, opacity = 0.85, glow = true }) {
  // Creates a glossy 3D sphere with highlight, rim light, and glow
  return (
    <Box sx={{
      position: 'absolute', width: size, height: size, borderRadius: '50%',
      pointerEvents: 'none', top, left, right, bottom,
      animation: `${anim} ${14 + delay * 2}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      opacity,
    }}>
      {/* Outer glow */}
      {glow && <Box sx={{
        position: 'absolute', inset: -size * 0.25, borderRadius: '50%',
        background: `radial-gradient(circle, ${color}40 0%, transparent 60%)`,
        animation: `d2SpherePulse ${5 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }} />}
      {/* Main sphere body */}
      <Box sx={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${color2 || color}cc, ${color}99 40%, ${color}55 65%, ${color}22 85%, transparent)`,
        boxShadow: `0 0 ${size * 0.4}px ${color}30, inset -${size * 0.1}px -${size * 0.1}px ${size * 0.25}px rgba(0,0,0,0.4)`,
      }} />
      {/* Specular highlight — top-left shine */}
      <Box sx={{
        position: 'absolute', top: '12%', left: '18%',
        width: '35%', height: '30%', borderRadius: '50%',
        background: `radial-gradient(ellipse, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.15) 40%, transparent 70%)`,
        transform: 'rotate(-20deg)',
      }} />
      {/* Secondary rim light */}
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
      animation: `d2FadeUp 0.6s ease both ${delay}s`,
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
   SUB — Stat Card
   ═══════════════════════════════════════════════════════════════ */
function StatCard({ data, delay }) {
  const { ref, display } = useCounter(data.value, 1800)
  const shown = data.suffix ? display + data.suffix : display
  return (
    <Grid item xs={6} md={3}>
      <GlassCard delay={delay}>
        <Box ref={ref} sx={{ p: 3, position: 'relative', overflow: 'hidden' }}>
          {/* Gradient glow behind icon */}
          <Box sx={{
            position: 'absolute', top: -10, right: -10, width: 80, height: 80, borderRadius: '50%',
            background: data.gradient, opacity: 0.1, filter: 'blur(20px)',
          }} />
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
            <Box sx={{
              width: 48, height: 48, borderRadius: '14px',
              background: data.gradient,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: `d2IconPop 0.6s cubic-bezier(0.34,1.56,0.64,1) both ${delay + 0.3}s`,
              boxShadow: `0 4px 20px ${C.p2}30`,
              '& svg': { color: '#fff', fontSize: 22 },
            }}>
              {data.icon}
            </Box>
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
          <Typography sx={{
            fontFamily: FF, fontSize: '2.2rem', fontWeight: 700,
            color: C.text, lineHeight: 1, letterSpacing: '-0.03em',
            animation: `d2CountUp 0.5s ease both ${delay + 0.3}s`,
          }}>
            {shown}
          </Typography>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.82rem', color: C.text3,
            mt: 1, fontWeight: 500,
          }}>
            {data.label}
          </Typography>
        </Box>
      </GlassCard>
    </Grid>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — Progress Ring
   ═══════════════════════════════════════════════════════════════ */
function ProgressRing({ value, color, size = 54, strokeWidth = 5 }) {
  const r = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const [off, setOff] = useState(circ)
  useEffect(() => {
    const t = setTimeout(() => setOff(circ - (value / 100) * circ), 400)
    return () => clearTimeout(t)
  }, [value, circ])
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={strokeWidth} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1.2s ease', filter: `drop-shadow(0 0 6px ${color}60)` }} />
    </svg>
  )
}

/* ═══════════════════════════════════════════════════════════════
   SUB — Bar Chart
   ═══════════════════════════════════════════════════════════════ */
function BarChartVert({ data, days }) {
  const maxVal = Math.max(...data)
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '10px', height: 140 }}>
      {data.map((v, i) => (
        <Tooltip key={i} title={`${days[i]}: ${v}`} arrow>
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Box sx={{
              width: '100%', maxWidth: 28, borderRadius: '8px 8px 4px 4px',
              height: `${(v / maxVal) * 100}%`, minHeight: 8,
              background: v === maxVal ? G.primary : `linear-gradient(180deg, ${C.p2}50, ${C.p2}15)`,
              animation: `d2BarGrow 0.8s ease both ${0.6 + i * 0.08}s`,
              transformOrigin: 'bottom',
              transition: 'all 0.25s ease',
              '&:hover': { background: G.primary, boxShadow: `0 0 15px ${C.p2}40` },
            }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.text3, fontWeight: 500 }}>{days[i]}</Typography>
          </Box>
        </Tooltip>
      ))}
    </Box>
  )
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function DesignTest2() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('overview')
  const [dialogOpen, setDialogOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // Calendar state
  const [calDate, setCalDate] = useState(new Date())
  const [calMonthKey, setCalMonthKey] = useState(0)
  const [calSlideDir, setCalSlideDir] = useState(1)
  const [calDialog, setCalDialog] = useState(false)
  const [calSelected, setCalSelected] = useState(null)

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
      entries.forEach(e => {
        if (e.isIntersecting) setActiveSection(e.target.id)
      })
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

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleLogout = () => { localStorage.clear(); navigate('/login') }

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
        <GlowSphere size={260} color={C.p1} color2={C.p2} top="3%" right="8%" anim="d2SphereFloat1" delay={0} />
        <GlowSphere size={180} color={C.p2} color2={C.pink} top="15%" left="-3%" anim="d2SphereFloat2" delay={1.5} />
        <GlowSphere size={340} color={C.pink} color2={C.p1} top="40%" right="-5%" anim="d2SphereFloat3" delay={0.8} opacity={0.7} />
        <GlowSphere size={120} color={C.p3} color2={C.p2} top="55%" left="5%" anim="d2SphereFloat1" delay={3} />
        <GlowSphere size={200} color={C.p2} color2="#d946ef" top="75%" left="15%" anim="d2SphereFloat2" delay={2} opacity={0.65} />
        <GlowSphere size={90} color={C.pink} color2={C.p1} top="30%" left="40%" anim="d2SphereFloat3" delay={4} opacity={0.5} />
        <GlowSphere size={60} color={C.p2} color2={C.p3} top="70%" right="20%" anim="d2SphereFloat1" delay={5} opacity={0.6} glow={false} />
        <GlowSphere size={45} color={C.pink} top="20%" left="55%" anim="d2SphereFloat2" delay={6} opacity={0.45} glow={false} />
        <GlowSphere size={30} color={C.p3} top="60%" left="65%" anim="d2SphereFloat3" delay={3.5} opacity={0.4} glow={false} />

        {/* Animated diagonal light streaks */}
        {[0, 1, 2, 3, 4].map(i => (
          <Box key={`streak-${i}`} sx={{
            position: 'absolute',
            top: `${5 + i * 20}%`, left: 0,
            width: '150%', height: '1px',
            background: `linear-gradient(90deg, transparent 0%, ${i % 2 === 0 ? C.p2 : C.pink}60 30%, rgba(255,255,255,0.5) 50%, ${i % 2 === 0 ? C.pink : C.p2}60 70%, transparent 100%)`,
            transform: 'rotate(-35deg)', transformOrigin: '0 0',
            animation: `d2Streak ${6 + i * 2}s linear infinite`,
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
            animation: `d2Twinkle ${2 + (i % 5) * 0.8}s ease-in-out infinite`,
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

      {/* ═══ STICKY TOP NAVBAR ═══ */}
      <Box sx={{
        position: 'fixed', top: 0, left: 0, right: 0, width: '100%', zIndex: 100,
        display: 'flex', alignItems: 'center',
        px: 4, py: 1.5,
        background: 'rgba(10,1,24,0.35)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        borderBottom: `1px solid ${C.glassB}`,
        animation: 'd2NavSlide 0.5s ease both',
      }}>
        <Box sx={{
          mx: 'auto', maxWidth: 1400, width: '100%',
          display: 'flex', alignItems: 'center',
        }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mr: 4 }}>
            <Box sx={{
              width: 34, height: 34, borderRadius: '10px',
              background: G.hero, backgroundSize: '300% 300%',
              animation: 'd2Shimmer 6s ease infinite',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Gavel sx={{ color: '#fff', fontSize: 17 }} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontWeight: 700, fontSize: '0.95rem', color: C.text, letterSpacing: '-0.02em' }}>
              LexiNode
            </Typography>
          </Box>

          {/* Section nav */}
          <Box sx={{ display: 'flex', gap: 0.5, flex: 1, justifyContent: 'center' }}>
            {SECTIONS.map((s, i) => (
              <Box key={s.id}
                onClick={() => scrollTo(s.id)}
                sx={{
                  px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
                  fontFamily: FF, fontSize: '0.78rem', fontWeight: 500,
                  color: activeSection === s.id ? C.text : C.text3,
                  bgcolor: activeSection === s.id ? 'rgba(168,85,247,0.15)' : 'transparent',
                  border: activeSection === s.id ? `1px solid ${C.p2}30` : '1px solid transparent',
                  transition: 'all 0.25s ease',
                  animation: `d2NavSlide 0.3s ease both ${0.1 + i * 0.04}s`,
                  '&:hover': { color: C.text, bgcolor: 'rgba(255,255,255,0.05)' },
                }}
              >
                {s.label}
              </Box>
            ))}
          </Box>

          {/* Right actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton onClick={() => navigate('/admin/design-test')} sx={{
              color: C.text3, '&:hover': { color: C.p2 },
            }}>
              <Tooltip title="Design Lab 1"><Palette sx={{ fontSize: 18 }} /></Tooltip>
            </IconButton>
            <IconButton sx={{
              color: C.text3, '&:hover': { color: C.text },
            }}>
              <Badge badgeContent={3} sx={{
                '& .MuiBadge-badge': {
                  bgcolor: C.pink, color: '#fff', fontSize: '0.55rem',
                  fontFamily: MONO, fontWeight: 700, minWidth: 15, height: 15,
                }
              }}>
                <Notifications sx={{ fontSize: 18 }} />
              </Badge>
            </IconButton>
            <Avatar onClick={handleLogout} sx={{
              width: 32, height: 32, cursor: 'pointer',
              background: G.primary, fontFamily: FF, fontSize: '0.8rem', fontWeight: 700,
              '&:hover': { boxShadow: `0 0 15px ${C.p2}40` },
            }}>
              {user.full_name?.charAt(0) || 'A'}
            </Avatar>
          </Box>
        </Box>
      </Box>

      {/* ═══ SCROLLABLE CONTENT ═══ */}
      <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 1200, mx: 'auto', px: 3 }}>

        {/* ─── SECTION: Overview ─── */}
        <Box id="overview" sx={{ pt: '120px', pb: 6 }}>
          {/* Hero area */}
          <Box sx={{ mb: 5, animation: 'd2FadeUp 0.6s ease both' }}>
            <Typography sx={{
              fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
              color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1.5,
            }}>
              Admin Dashboard
            </Typography>
            <Typography sx={{
              fontFamily: FF, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700,
              color: C.text, lineHeight: 1.1, letterSpacing: '-0.03em', mb: 1.5,
            }}>
              Welcome back,{' '}
              <Box component="span" sx={{
                background: G.hero, backgroundSize: '300% 300%',
                animation: 'd2Shimmer 4s ease infinite',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>
                {user.full_name || 'Admin'}
              </Box>
            </Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '1rem', color: C.text3, maxWidth: 500 }}>
              Cosmic design system — scroll through sections or click the navigation above
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, mt: 3 }}>
              <Button onClick={() => scrollTo('users')} sx={{
                fontFamily: FF, fontWeight: 600, fontSize: '0.82rem',
                background: G.primary, color: '#fff', borderRadius: '12px',
                textTransform: 'none', px: 3, py: 1,
                boxShadow: `0 4px 24px ${C.p2}30`,
                '&:hover': { boxShadow: `0 6px 32px ${C.p2}50` },
              }}>
                View Users
              </Button>
              <Button onClick={() => scrollTo('calendar')} sx={{
                fontFamily: FF, fontWeight: 600, fontSize: '0.82rem',
                color: C.text, border: `1px solid ${C.glassB}`,
                borderRadius: '12px', textTransform: 'none', px: 3, py: 1,
                backdropFilter: 'blur(8px)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.05)', borderColor: `${C.p2}40` },
              }}>
                Calendar
              </Button>
            </Box>
          </Box>

          {/* Stat cards */}
          <Grid container spacing={2.5}>
            {STAT_DATA.map((d, i) => <StatCard key={d.label} data={d} delay={0.15 + i * 0.1} />)}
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
          }}>Activity & Health</Typography>

          <Grid container spacing={2.5}>
            {/* Weekly chart */}
            <Grid item xs={12} md={4}>
              <GlassCard delay={0.1} sx={{ p: 3, height: '100%' }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 0.5 }}>
                  Weekly Activity
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mb: 2.5 }}>
                  This week's case activity
                </Typography>
                <BarChartVert data={WEEKLY_ACTIVITY} days={DAYS} />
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
                    <FiberManualRecord sx={{ fontSize: 7, color: C.green, animation: 'd2Pulse 1.5s infinite' }} />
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
                        animation: i === 0 ? 'd2SlideIn 0.3s ease both' : 'none',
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

            {/* System health */}
            <Grid item xs={12} md={4}>
              <GlassCard delay={0.3} sx={{ p: 3, height: '100%' }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 2.5 }}>
                  System Health
                </Typography>
                <Grid container spacing={2.5}>
                  {SYSTEM_METRICS.map(m => (
                    <Grid item xs={6} key={m.label}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ position: 'relative' }}>
                          <ProgressRing value={m.value} color={m.color} />
                          <Typography sx={{
                            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontFamily: MONO, fontSize: '0.7rem', fontWeight: 600, color: C.text,
                          }}>{m.value}%</Typography>
                        </Box>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, fontWeight: 500 }}>{m.label}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </GlassCard>
            </Grid>
          </Grid>
        </Box>

        {/* ─── SECTION: Users ─── */}
        <Box id="users" sx={{ py: 8 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Management</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4 }}>
            <Typography sx={{
              fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
              color: C.text, letterSpacing: '-0.02em',
            }}>Users</Typography>
            <Button startIcon={<Add />} sx={{
              fontFamily: FF, fontWeight: 600, fontSize: '0.78rem',
              background: G.primary, color: '#fff', borderRadius: '12px',
              textTransform: 'none', px: 2.5,
              boxShadow: `0 4px 20px ${C.p2}25`,
              '&:hover': { boxShadow: `0 6px 28px ${C.p2}40` },
            }}>Add User</Button>
          </Box>

          <GlassCard delay={0.1} sx={{ overflow: 'hidden' }}>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    {['User', 'Role', 'Status', 'Cases', 'Activity', 'Actions'].map(h => (
                      <TableCell key={h} sx={{
                        fontFamily: FF, fontSize: '0.68rem', fontWeight: 700, color: C.text3,
                        textTransform: 'uppercase', letterSpacing: '0.08em',
                        borderBottom: `1px solid ${C.glassB}`, py: 1.8,
                        bgcolor: 'rgba(255,255,255,0.02)',
                      }}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {USERS_DATA.map((u, i) => {
                    const role = ROLE_COLORS[u.role]
                    return (
                      <TableRow key={u.id} sx={{
                        animation: `d2FadeUp 0.4s ease both ${0.2 + i * 0.06}s`,
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' },
                        '& td': { borderBottom: `1px solid ${C.glassB}`, py: 2 },
                      }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{
                              width: 36, height: 36, bgcolor: role.bg,
                              fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: role.color,
                            }}>{u.name.charAt(0)}</Avatar>
                            <Box>
                              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{u.name}</Typography>
                              <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>{u.email}</Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{
                            fontFamily: FF, fontSize: '0.68rem', fontWeight: 600,
                            color: role.color, bgcolor: role.bg,
                            borderRadius: '8px', px: 1, py: 0.35, display: 'inline-block',
                          }}>{u.role}</Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <FiberManualRecord sx={{ fontSize: 8, color: u.status === 'active' ? C.green : C.amber }} />
                            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text, textTransform: 'capitalize' }}>{u.status}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.8rem', fontWeight: 600, color: C.text }}>{u.cases}</Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box sx={{ width: 60, height: 5, borderRadius: '3px', bgcolor: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                              <Box sx={{
                                height: '100%', borderRadius: '3px',
                                width: `${u.activity}%`,
                                background: u.activity > 80 ? G.primary : u.activity > 50 ? `${C.p2}` : C.amber,
                              }} />
                            </Box>
                            <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{u.activity}%</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 0.5 }}>
                            {[
                              { icon: <Visibility sx={{ fontSize: 15 }} />, c: C.p2 },
                              { icon: <Edit sx={{ fontSize: 15 }} />, c: C.amber },
                              { icon: <Delete sx={{ fontSize: 15 }} />, c: C.red },
                            ].map((a, ai) => (
                              <IconButton key={ai} sx={{
                                width: 30, height: 30, borderRadius: '8px',
                                color: C.text3, '&:hover': { color: a.c, bgcolor: `${a.c}15` },
                              }}>{a.icon}</IconButton>
                            ))}
                          </Box>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </GlassCard>
        </Box>

        {/* ─── SECTION: Calendar ─── */}
        <Box id="calendar" sx={{ py: 8 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Court Schedule</Typography>
          <Typography sx={{
            fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
            color: C.text, mb: 4, letterSpacing: '-0.02em',
          }}>Calendar</Typography>

          {(() => {
            const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
            const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
            const TIERS = [
              { max: 0, color: 'transparent', bg: 'transparent', tag: '' },
              { max: 9, color: C.emerald, bg: C.greenBg, tag: 'Low' },
              { max: 20, color: C.amber, bg: C.amberBg, tag: 'Moderate' },
              { max: Infinity, color: C.pink, bg: C.redBg, tag: 'Heavy' },
            ]
            const getTier = (count) => !count ? TIERS[0] : (TIERS.find(t => count <= t.max) || TIERS[3])

            const DEMO_HEARINGS = {
              3: [{ id: 1, title: 'State vs. Mehta', time: '10:00 AM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0482' }],
              7: [
                { id: 2, title: 'Nair vs. Thomas', time: '10:30 AM', type: 'CIVIL', status: 'SCHEDULED', cnr: 'KL-2026-CV-1134' },
                { id: 3, title: 'In Re: Sharma Trust', time: '2:00 PM', type: 'CIVIL', status: 'PENDING', cnr: 'KL-2026-CV-1201' },
              ],
              11: [
                { id: 4, title: 'State vs. Kapoor', time: '9:30 AM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0501' },
                { id: 5, title: 'City Corp vs. Builders Ltd', time: '11:00 AM', type: 'CIVIL', status: 'ADJOURNED', cnr: 'KL-2026-CV-1156' },
                { id: 6, title: 'State vs. Verma', time: '2:30 PM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0523' },
              ],
              15: [{ id: 7, title: 'Patel vs. Insurance Corp', time: '10:00 AM', type: 'CIVIL', status: 'SCHEDULED', cnr: 'KL-2026-CV-1178' }],
              18: [
                { id: 8, title: 'State vs. Reddy', time: '9:00 AM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0544' },
                { id: 9, title: 'Gupta vs. State Bank', time: '11:30 AM', type: 'CIVIL', status: 'SCHEDULED', cnr: 'KL-2026-CV-1190' },
                { id: 10, title: 'Workers Union vs. Factory', time: '2:00 PM', type: 'LABOUR', status: 'HEARING', cnr: 'KL-2026-LB-0045' },
                { id: 11, title: 'Singh vs. Municipal Corp', time: '3:30 PM', type: 'CIVIL', status: 'PENDING', cnr: 'KL-2026-CV-1198' },
              ],
              22: [
                { id: 12, title: 'State vs. Associates', time: '10:00 AM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0567' },
                { id: 13, title: 'Menon vs. Kumar', time: '2:00 PM', type: 'CIVIL', status: 'SCHEDULED', cnr: 'KL-2026-CV-1210' },
              ],
              25: [{ id: 14, title: 'State vs. Iyer', time: '10:30 AM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0589' }],
            }

            const yr = calDate.getFullYear(), mo = calDate.getMonth()
            const workloadMap = {}
            Object.entries(DEMO_HEARINGS).forEach(([day, hs]) => {
              const d = new Date(yr, mo, parseInt(day))
              workloadMap[d.toDateString()] = hs.length
            })

            const daysInMonth = new Date(yr, mo + 1, 0).getDate()
            const startDay = new Date(yr, mo, 1).getDay()
            const calDays = []
            for (let i = 0; i < startDay; i++) calDays.push(null)
            for (let d = 1; d <= daysInMonth; d++) calDays.push(new Date(yr, mo, d))

            const isToday = (dt) => dt && dt.toDateString() === new Date().toDateString()
            const totalHearings = Object.values(workloadMap).reduce((a, b) => a + b, 0)

            const handlePrev = () => { setCalSlideDir(-1); setCalMonthKey(k => k + 1); setCalDate(new Date(yr, mo - 1)) }
            const handleNext = () => { setCalSlideDir(1); setCalMonthKey(k => k + 1); setCalDate(new Date(yr, mo + 1)) }
            const handleDateClick = (dt) => { setCalSelected(dt); setCalDialog(true) }
            const selectedHearings = calSelected ? (DEMO_HEARINGS[calSelected.getDate()] || []) : []

            return (
              <>
                {/* Legend */}
                <Box sx={{ display: 'flex', gap: 3, mb: 3, animation: 'd2FadeUp 0.4s ease both' }}>
                  {TIERS.slice(1).map(tier => (
                    <Box key={tier.tag} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: tier.color, boxShadow: `0 0 6px ${tier.color}40` }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, fontWeight: 500 }}>{tier.tag}</Typography>
                    </Box>
                  ))}
                  <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text3, ml: 'auto' }}>
                    {totalHearings} hearings this month
                  </Typography>
                </Box>

                <GlassCard delay={0.1} sx={{ overflow: 'hidden' }}>
                  {/* Month nav */}
                  <Box sx={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    px: 3, py: 2, borderBottom: `1px solid ${C.glassB}`,
                    bgcolor: 'rgba(255,255,255,0.02)',
                  }}>
                    <IconButton onClick={handlePrev} sx={{
                      color: C.text3, border: `1px solid ${C.glassB}`, borderRadius: '10px',
                      width: 36, height: 36, '&:hover': { color: C.text, bgcolor: 'rgba(255,255,255,0.04)' },
                    }}><ChevronLeft sx={{ fontSize: 18 }} /></IconButton>
                    <Typography key={calMonthKey} sx={{
                      fontFamily: FF, fontSize: '1.15rem', fontWeight: 700, color: C.text,
                      '--dir': calSlideDir > 0 ? '20px' : '-20px',
                      animation: 'd2CalMonth 0.35s ease both',
                    }}>
                      {MONTH_NAMES[mo]} {yr}
                    </Typography>
                    <IconButton onClick={handleNext} sx={{
                      color: C.text3, border: `1px solid ${C.glassB}`, borderRadius: '10px',
                      width: 36, height: 36, '&:hover': { color: C.text, bgcolor: 'rgba(255,255,255,0.04)' },
                    }}><ChevronRight sx={{ fontSize: 18 }} /></IconButton>
                  </Box>

                  {/* Day headers */}
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', px: 2, pt: 2, pb: 1 }}>
                    {DAY_NAMES.map(d => (
                      <Typography key={d} sx={{
                        fontFamily: FF, fontSize: '0.65rem', fontWeight: 700, color: C.text3,
                        textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.08em',
                      }}>{d}</Typography>
                    ))}
                  </Box>

                  {/* Grid */}
                  <Box key={calMonthKey} sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', p: 2, pt: 0.5 }}>
                    {calDays.map((dt, idx) => {
                      if (!dt) return <Box key={idx} sx={{ minHeight: 80 }} />
                      const dStr = dt.toDateString()
                      const count = workloadMap[dStr] || 0
                      const tier = getTier(count)
                      const today = isToday(dt)
                      const row = Math.floor(idx / 7), col = idx % 7
                      const cellDelay = 0.02 * (row * 2 + col)

                      return (
                        <Tooltip key={idx} title={count ? `${count} hearings` : 'No hearings'} arrow placement="top">
                          <Box
                            onClick={() => handleDateClick(dt)}
                            sx={{
                              minHeight: 80, borderRadius: '12px', cursor: 'pointer', position: 'relative',
                              bgcolor: today ? `${C.p2}12` : count ? tier.bg : 'transparent',
                              border: today ? `2px solid ${C.p2}60` : `1px solid ${count ? `${tier.color}20` : C.glassB}`,
                              p: 1,
                              animation: `d2CalCell 0.3s ease both ${cellDelay}s`,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                bgcolor: count ? `${tier.color}15` : 'rgba(255,255,255,0.03)',
                                transform: 'translateY(-2px)',
                                boxShadow: count ? `0 4px 16px ${tier.color}15` : 'none',
                              },
                            }}
                          >
                            <Typography sx={{
                              fontFamily: MONO, fontSize: '0.78rem', fontWeight: today ? 700 : 500,
                              color: today ? C.p2 : count ? C.text : C.text3, lineHeight: 1,
                            }}>{dt.getDate()}</Typography>

                            {count > 0 && (
                              <Box sx={{ position: 'absolute', bottom: 8, left: 0, right: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5 }}>
                                <Gavel sx={{
                                  fontSize: 14, color: tier.color,
                                  animation: `d2GavelDrop 0.5s cubic-bezier(0.34,1.56,0.64,1) both ${cellDelay + 0.15}s`,
                                  filter: `drop-shadow(0 0 4px ${tier.color}40)`,
                                }} />
                                <Box sx={{
                                  fontFamily: MONO, fontSize: '0.62rem', fontWeight: 700,
                                  color: '#fff', bgcolor: tier.color, borderRadius: '6px',
                                  px: 0.5, py: 0.1, minWidth: 16, textAlign: 'center', lineHeight: 1.3,
                                  boxShadow: `0 2px 8px ${tier.color}30`,
                                }}>{count}</Box>
                              </Box>
                            )}

                            {today && !count && (
                              <Box sx={{
                                position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
                                width: 6, height: 6, borderRadius: '50%', bgcolor: C.p2,
                                boxShadow: `0 0 8px ${C.p2}60`,
                              }} />
                            )}
                          </Box>
                        </Tooltip>
                      )
                    })}
                  </Box>
                </GlassCard>

                {/* Calendar dialog */}
                <Dialog
                  open={calDialog} onClose={() => setCalDialog(false)}
                  maxWidth="sm" fullWidth
                  PaperProps={{ sx: {
                    bgcolor: C.bg2, borderRadius: '20px',
                    border: `1px solid ${C.glassB}`,
                    animation: 'd2DialogIn 0.3s ease both',
                    backgroundImage: 'none',
                  } }}
                >
                  <Box sx={{
                    px: 3, py: 2.5, borderBottom: `1px solid ${C.glassB}`,
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                    bgcolor: 'rgba(255,255,255,0.02)',
                  }}>
                    <Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: C.text, mb: 0.25 }}>
                        Daily Cause List
                      </Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>
                        {calSelected?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </Typography>
                    </Box>
                    <IconButton onClick={() => setCalDialog(false)} sx={{
                      color: C.text3, width: 30, height: 30, border: `1px solid ${C.glassB}`, borderRadius: '8px',
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.05)', color: C.text },
                    }}><CloseIcon sx={{ fontSize: 16 }} /></IconButton>
                  </Box>

                  <Box sx={{ px: 3, py: 2.5, maxHeight: 480, overflow: 'auto' }}>
                    {selectedHearings.length === 0 ? (
                      <Box sx={{ textAlign: 'center', py: 5 }}>
                        <CalendarMonth sx={{ fontSize: 40, color: C.textD, mb: 1 }} />
                        <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text3 }}>No hearings scheduled</Typography>
                      </Box>
                    ) : (
                      <>
                        <Box sx={{
                          display: 'flex', alignItems: 'center', gap: 1,
                          bgcolor: getTier(selectedHearings.length).bg,
                          border: `1px solid ${getTier(selectedHearings.length).color}20`,
                          borderRadius: '12px', px: 2, py: 1, mb: 2.5,
                        }}>
                          <FiberManualRecord sx={{ fontSize: 8, color: getTier(selectedHearings.length).color }} />
                          <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>
                            <Box component="span" sx={{ fontWeight: 700, color: C.text, fontFamily: MONO }}>{selectedHearings.length}</Box>
                            {' '}hearing{selectedHearings.length > 1 ? 's' : ''} scheduled
                          </Typography>
                        </Box>
                        <Stack spacing={1.5}>
                          {selectedHearings.map((h, hi) => (
                            <Box key={h.id} sx={{
                              bgcolor: C.glass, border: `1px solid ${C.glassB}`, borderRadius: '14px', p: 2,
                              animation: `d2HearingIn 0.3s ease both ${0.05 + hi * 0.06}s`,
                              transition: 'all 0.2s ease',
                              '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}20` },
                            }}>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Box sx={{
                                    fontFamily: MONO, fontSize: '0.65rem', fontWeight: 700,
                                    color: C.p2, bgcolor: C.violetBg, borderRadius: '6px',
                                    width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
                                  }}>{hi + 1}</Box>
                                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{h.title}</Typography>
                                </Box>
                                <Box sx={{
                                  display: 'flex', alignItems: 'center', gap: 0.5,
                                  bgcolor: C.redBg, borderRadius: '6px', px: 1, py: 0.25,
                                }}>
                                  <AccessTime sx={{ fontSize: 12, color: C.pink }} />
                                  <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.pink, fontWeight: 600 }}>{h.time}</Typography>
                                </Box>
                              </Box>
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: C.text3, mb: 1 }}>CNR: {h.cnr}</Typography>
                              <Box sx={{ display: 'flex', gap: 0.75 }}>
                                <Box sx={{
                                  fontFamily: FF, fontSize: '0.65rem', fontWeight: 600,
                                  color: C.sky, bgcolor: C.blueBg, borderRadius: '6px', px: 0.8, py: 0.2,
                                }}>{h.type}</Box>
                                <Box sx={{
                                  fontFamily: FF, fontSize: '0.65rem', fontWeight: 600,
                                  color: C.emerald, bgcolor: C.greenBg, borderRadius: '6px', px: 0.8, py: 0.2,
                                }}>{h.status}</Box>
                              </Box>
                            </Box>
                          ))}
                        </Stack>
                      </>
                    )}
                  </Box>
                </Dialog>
              </>
            )
          })()}
        </Box>

        {/* ─── SECTION: Distribution ─── */}
        <Box id="distribution" sx={{ py: 8 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Insights</Typography>
          <Typography sx={{
            fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
            color: C.text, mb: 4, letterSpacing: '-0.02em',
          }}>Distribution & Tags</Typography>

          <Grid container spacing={2.5}>
            {/* Case distribution */}
            <Grid item xs={12} md={6}>
              <GlassCard delay={0.1} sx={{ p: 3 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 2.5 }}>
                  Case Distribution
                </Typography>
                {/* Horizontal stacked bar */}
                <Box sx={{ display: 'flex', height: 12, borderRadius: '6px', overflow: 'hidden', mb: 2.5 }}>
                  {CASE_DISTRIBUTION.map((d) => (
                    <Tooltip key={d.label} title={`${d.label}: ${d.value}%`} arrow>
                      <Box sx={{
                        width: `${d.value}%`, bgcolor: d.color,
                        transition: 'all 0.3s ease',
                        '&:hover': { filter: 'brightness(1.2)', transform: 'scaleY(1.5)' },
                      }} />
                    </Tooltip>
                  ))}
                </Box>
                <Stack spacing={1}>
                  {CASE_DISTRIBUTION.map(d => (
                    <Box key={d.label} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: '2px', bgcolor: d.color, boxShadow: `0 0 6px ${d.color}40` }} />
                        <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>{d.label}</Typography>
                      </Box>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', fontWeight: 600, color: C.text }}>{d.value}%</Typography>
                    </Box>
                  ))}
                </Stack>
              </GlassCard>
            </Grid>

            {/* Tags + Skeleton */}
            <Grid item xs={12} md={6}>
              <Stack spacing={2.5}>
                <GlassCard delay={0.2} sx={{ p: 3 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 2 }}>
                    Tags & Labels
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {[
                      { label: 'Urgent', color: C.red, bg: C.redBg },
                      { label: 'Civil', color: C.p2, bg: C.violetBg },
                      { label: 'Criminal', color: C.pink, bg: 'rgba(236,72,153,0.12)' },
                      { label: 'Family', color: C.amber, bg: C.amberBg },
                      { label: 'Verified', color: C.green, bg: C.greenBg },
                      { label: 'System', color: C.sky, bg: C.blueBg },
                    ].map(t => (
                      <Box key={t.label} sx={{
                        fontFamily: FF, fontSize: '0.74rem', fontWeight: 600,
                        color: t.color, bgcolor: t.bg, borderRadius: '10px',
                        px: 1.5, py: 0.5, cursor: 'pointer',
                        transition: 'all 0.2s', '&:hover': { transform: 'scale(1.08)', boxShadow: `0 0 10px ${t.color}20` },
                      }}>{t.label}</Box>
                    ))}
                  </Box>
                </GlassCard>

                <GlassCard delay={0.3} sx={{ p: 3 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 2 }}>
                    Loading State
                  </Typography>
                  <Stack spacing={1.5}>
                    {[1, 0.65, 0.8].map((w, i) => (
                      <Box key={i} sx={{
                        height: 10, borderRadius: '5px', width: `${w * 100}%`,
                        background: `linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)`,
                        backgroundSize: '200% 100%', animation: `d2Shimmer 2s ease infinite ${i * 0.15}s`,
                      }} />
                    ))}
                    <Box sx={{ display: 'flex', gap: 1.5, mt: 1 }}>
                      <Box sx={{
                        width: 40, height: 40, borderRadius: '12px',
                        background: `linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)`,
                        backgroundSize: '200% 100%', animation: 'd2Shimmer 2s ease infinite',
                      }} />
                      <Box sx={{ flex: 1 }}>
                        <Box sx={{
                          height: 10, borderRadius: '5px', width: '45%', mb: 1,
                          background: `linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)`,
                          backgroundSize: '200% 100%', animation: 'd2Shimmer 2s ease infinite 0.1s',
                        }} />
                        <Box sx={{
                          height: 8, borderRadius: '5px', width: '30%',
                          background: `linear-gradient(90deg, rgba(255,255,255,0.03) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.03) 75%)`,
                          backgroundSize: '200% 100%', animation: 'd2Shimmer 2s ease infinite 0.2s',
                        }} />
                      </Box>
                    </Box>
                  </Stack>
                </GlassCard>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        {/* ─── SECTION: Actions ─── */}
        <Box id="actions" sx={{ py: 8, pb: 12 }}>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
            color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1,
          }}>Controls</Typography>
          <Typography sx={{
            fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
            color: C.text, mb: 4, letterSpacing: '-0.02em',
          }}>Actions & Forms</Typography>

          <Grid container spacing={2.5}>
            {/* Alerts */}
            <Grid item xs={12} md={6}>
              <GlassCard delay={0.1} sx={{ p: 3 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 2 }}>
                  System Alerts
                </Typography>
                <Grid container spacing={1.5} sx={{ mb: 3 }}>
                  {[
                    { label: 'Systems Normal', icon: <CheckCircle sx={{ fontSize: 16 }} />, color: C.green, bg: C.greenBg },
                    { label: '2 Warnings', icon: <Warning sx={{ fontSize: 16 }} />, color: C.amber, bg: C.amberBg },
                    { label: '1 Error', icon: <ErrorIcon sx={{ fontSize: 16 }} />, color: C.red, bg: C.redBg },
                    { label: 'Update Ready', icon: <Info sx={{ fontSize: 16 }} />, color: C.sky, bg: C.blueBg },
                  ].map((a, i) => (
                    <Grid item xs={6} key={i}>
                      <Box sx={{
                        display: 'flex', alignItems: 'center', gap: 1,
                        p: 1.5, borderRadius: '12px', bgcolor: a.bg,
                        border: `1px solid ${a.color}15`,
                        animation: `d2ScaleIn 0.3s ease both ${0.2 + i * 0.06}s`,
                      }}>
                        <Box sx={{ color: a.color }}>{a.icon}</Box>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: a.color }}>{a.label}</Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>

                {/* Button showcase */}
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text2, mb: 1.5 }}>Button Variants</Typography>
                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                  <Button sx={{
                    fontFamily: FF, fontWeight: 600, fontSize: '0.75rem',
                    background: G.primary, color: '#fff', borderRadius: '12px', textTransform: 'none',
                    px: 2.5, boxShadow: `0 4px 16px ${C.p2}30`,
                  }}>Primary</Button>
                  <Button sx={{
                    fontFamily: FF, fontWeight: 600, fontSize: '0.75rem',
                    background: G.hero, backgroundSize: '300% 300%',
                    animation: 'd2Shimmer 4s ease infinite',
                    color: '#fff', borderRadius: '12px', textTransform: 'none', px: 2.5,
                  }}>Cosmic</Button>
                  <Button sx={{
                    fontFamily: FF, fontWeight: 600, fontSize: '0.75rem',
                    color: C.text, border: `1px solid ${C.glassB}`, borderRadius: '12px',
                    textTransform: 'none', px: 2.5,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.05)' },
                  }}>Outlined</Button>
                  <Button sx={{
                    fontFamily: FF, fontWeight: 600, fontSize: '0.75rem',
                    color: C.red, bgcolor: C.redBg, borderRadius: '12px',
                    textTransform: 'none', px: 2.5,
                  }}>Danger</Button>
                  <Button sx={{
                    fontFamily: FF, fontWeight: 600, fontSize: '0.75rem',
                    color: C.text3, borderRadius: '12px', textTransform: 'none', px: 2.5,
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' },
                  }}>Ghost</Button>
                </Box>
              </GlassCard>
            </Grid>

            {/* Form */}
            <Grid item xs={12} md={6}>
              <GlassCard delay={0.2} sx={{ p: 3 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text, mb: 2 }}>
                  Quick Action
                </Typography>
                <Stack spacing={2}>
                  <TextField label="Full Name" size="small" fullWidth variant="outlined"
                    InputProps={{ sx: { fontFamily: FF, fontSize: '0.82rem', borderRadius: '12px', color: C.text } }}
                    InputLabelProps={{ sx: { fontFamily: FF, fontSize: '0.82rem', color: C.text3 } }}
                    sx={{ '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: C.glassB },
                      '&:hover fieldset': { borderColor: `${C.p2}40` },
                      '&.Mui-focused fieldset': { borderColor: C.p2 },
                    } }}
                  />
                  <TextField label="Email Address" size="small" fullWidth variant="outlined"
                    InputProps={{ sx: { fontFamily: FF, fontSize: '0.82rem', borderRadius: '12px', color: C.text } }}
                    InputLabelProps={{ sx: { fontFamily: FF, fontSize: '0.82rem', color: C.text3 } }}
                    sx={{ '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: C.glassB },
                      '&:hover fieldset': { borderColor: `${C.p2}40` },
                      '&.Mui-focused fieldset': { borderColor: C.p2 },
                    } }}
                  />
                  <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                    <Button sx={{
                      fontFamily: FF, color: C.text2, border: `1px solid ${C.glassB}`,
                      borderRadius: '12px', textTransform: 'none', fontSize: '0.78rem', fontWeight: 600,
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.04)' },
                    }}>Cancel</Button>
                    <Button onClick={() => setDialogOpen(true)} sx={{
                      fontFamily: FF, background: G.primary, color: '#fff', fontWeight: 600,
                      borderRadius: '12px', textTransform: 'none', fontSize: '0.78rem',
                      boxShadow: `0 4px 16px ${C.p2}30`,
                    }}>Submit</Button>
                  </Box>
                </Stack>
              </GlassCard>
            </Grid>
          </Grid>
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

      {/* ═══ CONFIRM DIALOG ═══ */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth
        PaperProps={{ sx: {
          bgcolor: C.bg2, borderRadius: '20px',
          border: `1px solid ${C.glassB}`,
          animation: 'd2DialogIn 0.3s ease both',
          backgroundImage: 'none',
        } }}
      >
        <DialogTitle sx={{ pb: 1, pt: 2.5, px: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Box sx={{
              width: 28, height: 28, borderRadius: '8px',
              background: G.warm, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Warning sx={{ fontSize: 15, color: '#fff' }} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontWeight: 700, color: C.text, fontSize: '0.95rem' }}>
              Confirm Action
            </Typography>
          </Box>
          <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
            This action cannot be undone
          </Typography>
        </DialogTitle>
        <DialogContent sx={{ px: 2.5 }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, mb: 2 }}>
            Are you sure you want to verify this lawyer? They will gain full system access.
          </Typography>
          <Box sx={{
            bgcolor: C.blueBg, borderRadius: '12px', p: 1.5,
            border: `1px solid ${C.sky}15`,
            display: 'flex', alignItems: 'center', gap: 1.5,
          }}>
            <Info sx={{ fontSize: 16, color: C.sky }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.76rem', color: C.sky }}>
              The user will be notified by email.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 2.5, py: 2, borderTop: `1px solid ${C.glassB}` }}>
          <Button onClick={() => setDialogOpen(false)} sx={{
            fontFamily: FF, color: C.text2, border: `1px solid ${C.glassB}`,
            borderRadius: '12px', textTransform: 'none', fontSize: '0.78rem', fontWeight: 600,
            '&:hover': { bgcolor: 'rgba(255,255,255,0.04)' },
          }}>Cancel</Button>
          <Button onClick={() => setDialogOpen(false)} sx={{
            fontFamily: FF, background: G.primary, color: '#fff', fontWeight: 600,
            borderRadius: '12px', textTransform: 'none', fontSize: '0.78rem',
            boxShadow: `0 4px 16px ${C.p2}30`,
          }}>Confirm</Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
