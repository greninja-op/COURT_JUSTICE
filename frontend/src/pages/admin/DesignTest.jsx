import { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Typography, Grid, TextField, Button, Divider,
  Chip, Avatar, IconButton, Badge, Stack, Tooltip,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  LinearProgress, Dialog, DialogTitle, DialogContent, DialogActions,
  List, ListItem, ListItemButton, ListItemIcon, ListItemText,
} from '@mui/material'
import {
  TrendingUp, People, Gavel, AccountBalance, Edit, Delete,
  Visibility, Search, Add, FilterList, ArrowUpward, ArrowDownward,
  FiberManualRecord, Schedule, PersonAdd, Description,
  Dashboard as DashboardIcon, Security, Settings, History,
  Logout, Notifications, ChevronLeft, Palette,
  Speed, BarChart, PieChart, Storage, CloudQueue,
  KeyboardCommandKey, East, MoreHoriz, Circle, CheckCircle,
  Warning, Error as ErrorIcon, Info, AccessTime,
  CalendarMonth, ChevronRight, Close as CloseIcon, AutoAwesome
} from '@mui/icons-material'

/* ═══════════════════════════════════════════════════════════════
   FONT FAMILY
   ═══════════════════════════════════════════════════════════════ */
const FF = "'Space Grotesk', sans-serif"
const MONO = "'JetBrains Mono', monospace"

/* ═══════════════════════════════════════════════════════════════
   COLOR SYSTEM — Deep Noir + Electric Accents
   ═══════════════════════════════════════════════════════════════ */
const C = {
  // Backgrounds — layered depth
  bg:       '#030303',
  bg2:      '#080808',
  surface:  '#0c0c0e',
  raised:   '#131316',
  elevated: '#1a1a1f',
  // Borders
  border:   '#1e1e24',
  borderL:  '#2a2a32',
  borderH:  '#38384a',
  // Text
  text:     '#e8e8ed',
  text2:    '#9898a8',
  text3:    '#5c5c6e',
  textD:    '#3a3a48',
  // Primary gradient endpoints
  p1:       '#6366f1',  // indigo
  p2:       '#8b5cf6',  // violet
  p3:       '#a855f7',  // purple
  // Accent colors
  cyan:     '#22d3ee',
  teal:     '#2dd4bf',
  emerald:  '#34d399',
  rose:     '#fb7185',
  orange:   '#fb923c',
  amber:    '#fbbf24',
  sky:      '#38bdf8',
  // Semantic
  green:    '#4ade80',
  greenBg:  '#4ade800d',
  red:      '#f87171',
  redBg:    '#f871710d',
  amberBg:  '#fbbf240d',
  blueBg:   '#38bdf80d',
}

/* Gradient generator */
const G = {
  primary: `linear-gradient(135deg, ${C.p1}, ${C.p2}, ${C.p3})`,
  accent:  `linear-gradient(135deg, ${C.cyan}, ${C.teal})`,
  warm:    `linear-gradient(135deg, ${C.rose}, ${C.orange})`,
  mesh:    `radial-gradient(ellipse at 20% 50%, ${C.p1}08 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, ${C.cyan}06 0%, transparent 50%),
            radial-gradient(ellipse at 50% 80%, ${C.rose}05 0%, transparent 50%)`,
}

/* ═══════════════════════════════════════════════════════════════
   CSS KEYFRAMES
   ═══════════════════════════════════════════════════════════════ */
const KEYFRAMES = `
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-16px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes gradientShift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
@keyframes borderRotate {
  0%   { --angle: 0deg; }
  100% { --angle: 360deg; }
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.4; }
}
@keyframes orbit {
  from { transform: rotate(0deg) translateX(var(--r)) rotate(0deg); }
  to   { transform: rotate(360deg) translateX(var(--r)) rotate(-360deg); }
}
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes barFill {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes countUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes ripple {
  0%   { transform: scale(1); opacity: 0.4; }
  100% { transform: scale(2.5); opacity: 0; }
}
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%      { transform: translateY(-6px); }
}
@keyframes scanLine {
  0%   { top: -2px; }
  100% { top: 100%; }
}
@keyframes typewriter {
  from { width: 0; }
  to   { width: 100%; }
}
@keyframes iconPop {
  0%   { transform: scale(0) rotate(-45deg); opacity: 0; }
  50%  { transform: scale(1.25) rotate(8deg); opacity: 1; }
  70%  { transform: scale(0.9) rotate(-4deg); }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes calCellIn {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes calSlideMonth {
  from { opacity: 0; transform: translateX(var(--slide-dir, 20px)); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes calGavelBounce {
  0%   { transform: scale(0) rotate(-30deg); }
  50%  { transform: scale(1.3) rotate(5deg); }
  70%  { transform: scale(0.9) rotate(-3deg); }
  100% { transform: scale(1) rotate(0deg); }
}
@keyframes calCountBounce {
  0%   { transform: scale(0); }
  60%  { transform: scale(1.15); }
  100% { transform: scale(1); }
}
@keyframes calPulse {
  0%, 100% { box-shadow: 0 0 0 0 var(--pulse-color); }
  50%      { box-shadow: 0 0 12px 3px var(--pulse-color); }
}
@keyframes calDialogIn {
  from { opacity: 0; transform: translateY(24px) scale(0.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes calHearingSlide {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: translateX(0); }
}
`

/* ═══════════════════════════════════════════════════════════════
   SIDEBAR CONFIG
   ═══════════════════════════════════════════════════════════════ */
const SIDEBAR_W = 260
const SIDEBAR_COLLAPSED = 72

const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin', badge: null },
      { text: 'Analytics', icon: <BarChart />, path: '/admin/analytics', badge: null },
    ]
  },
  {
    label: 'Management',
    items: [
      { text: 'Users', icon: <People />, path: '/admin/users', badge: null },
      { text: 'Pending Lawyers', icon: <Security />, path: '/admin/pending-lawyers', badge: 3 },
      { text: 'Create Judge', icon: <PersonAdd />, path: '/admin/create-judge', badge: null },
    ]
  },
  {
    label: 'Court',
    items: [
      { text: 'Court Settings', icon: <Gavel />, path: '/admin/court-settings', badge: null },
      { text: 'Audit Logs', icon: <History />, path: '/admin/audit-logs', badge: null },
      { text: 'Storage', icon: <Storage />, path: '/admin/storage', badge: null },
    ]
  },
  {
    label: 'System',
    items: [
      { text: 'Settings', icon: <Settings />, path: '/admin/settings', badge: null },
      { text: 'Design Lab 1', icon: <Palette />, path: '/admin/design-test', active: true },
      { text: 'Design Lab 2', icon: <AutoAwesome />, path: '/admin/design-test-2' },
    ]
  },
]

/* ═══════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════ */
const STAT_DATA = [
  { label: 'Total Users', value: 12847, icon: <People />, change: 12.5, gradient: G.primary, color: C.p2 },
  { label: 'Active Cases', value: 3842, icon: <Gavel />, change: 5.2, gradient: G.accent, color: C.cyan },
  { label: 'Hearings Today', value: 284, icon: <AccountBalance />, change: -2.1, gradient: G.warm, color: C.rose },
  { label: 'System Uptime', value: 99.97, suffix: '%', icon: <Speed />, change: 0.3, gradient: `linear-gradient(135deg, ${C.emerald}, ${C.teal})`, color: C.emerald },
]

const USERS_DATA = [
  { id: 1, name: 'Adv. Priya Menon', email: 'priya@mail.com', role: 'LAWYER', status: 'active', cases: 47, activity: 92, date: 'Dec 10, 2025' },
  { id: 2, name: 'Justice K.R. Nair', email: 'krnair@court.in', role: 'JUDGE', status: 'active', cases: 156, activity: 88, date: 'Nov 22, 2025' },
  { id: 3, name: 'Rajan Thomas', email: 'rajan@mail.com', role: 'CIVILIAN', status: 'pending', cases: 2, activity: 34, date: 'Jan 5, 2026' },
  { id: 4, name: 'Admin Suresh', email: 'suresh@court.in', role: 'ADMIN', status: 'active', cases: 0, activity: 100, date: 'Sep 15, 2025' },
  { id: 5, name: 'Adv. Kapil Sharma', email: 'kapil@lawfirm.in', role: 'LAWYER', status: 'active', cases: 63, activity: 78, date: 'Feb 1, 2026' },
]

const ROLE_CONFIG = {
  ADMIN:    { color: C.rose, bg: C.redBg, label: 'Admin' },
  JUDGE:    { color: C.amber, bg: C.amberBg, label: 'Judge' },
  LAWYER:   { color: C.sky, bg: C.blueBg, label: 'Lawyer' },
  CIVILIAN: { color: C.text3, bg: `${C.text3}0d`, label: 'Civilian' },
}

const ACTIVITY_FEED = [
  { type: 'success', text: 'Case #4821 verdict delivered', time: '2m ago', icon: <CheckCircle sx={{ fontSize: 15 }} /> },
  { type: 'info', text: 'New lawyer registration: Adv. Meera K.', time: '5m ago', icon: <Info sx={{ fontSize: 15 }} /> },
  { type: 'warning', text: '3 hearings rescheduled for tomorrow', time: '12m ago', icon: <Warning sx={{ fontSize: 15 }} /> },
  { type: 'error', text: 'Document upload failed: Case #3917', time: '18m ago', icon: <ErrorIcon sx={{ fontSize: 15 }} /> },
  { type: 'info', text: 'System backup completed successfully', time: '25m ago', icon: <Info sx={{ fontSize: 15 }} /> },
  { type: 'success', text: 'Lawyer Adv. Sharma verified', time: '32m ago', icon: <CheckCircle sx={{ fontSize: 15 }} /> },
]

const SYSTEM_METRICS = [
  { label: 'CPU Load', value: 23, color: C.cyan },
  { label: 'Memory', value: 67, color: C.p2 },
  { label: 'Storage', value: 45, color: C.emerald },
  { label: 'Network', value: 12, color: C.sky },
]

const CASE_DISTRIBUTION = [
  { label: 'Civil', value: 38, color: C.cyan },
  { label: 'Criminal', value: 27, color: C.rose },
  { label: 'Family', value: 18, color: C.amber },
  { label: 'Commercial', value: 12, color: C.emerald },
  { label: 'Other', value: 5, color: C.text3 },
]

const WEEKLY_ACTIVITY = [65, 42, 78, 55, 89, 72, 94]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/* ═══════════════════════════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════════════════════════ */
function useCounter(target, duration = 1600) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    const start = performance.now()
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 4)
      setVal(target < 100 ? +(eased * target).toFixed(2) : Math.round(eased * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration])
  return val
}

/* ═══════════════════════════════════════════════════════════════
   SUB-COMPONENTS
   ═══════════════════════════════════════════════════════════════ */

/* ── Gradient Border Card ── */
function GradientCard({ children, gradient = G.primary, delay = 0, sx = {}, ...props }) {
  return (
    <Box sx={{
      position: 'relative', borderRadius: '14px', p: '1px',
      background: C.border,
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      animation: `fadeUp 0.5s ease both ${delay}s`,
      '&:hover': {
        background: gradient,
        transform: 'translateY(-2px)',
        boxShadow: `0 8px 32px ${C.p1}15`,
      },
      ...sx,
    }} {...props}>
      <Box sx={{
        bgcolor: C.surface,
        borderRadius: '13px',
        height: '100%',
        overflow: 'hidden',
      }}>
        {children}
      </Box>
    </Box>
  )
}

/* ── Stat Card ── */
function StatCard({ data, delay }) {
  const count = useCounter(data.value, 1800)
  const display = data.suffix ? count + data.suffix : count.toLocaleString()
  return (
    <Grid item xs={6} lg={3}>
      <GradientCard gradient={data.gradient} delay={delay}>
        <Box sx={{ p: 2.5, position: 'relative' }}>
          {/* Glow orb */}
          <Box sx={{
            position: 'absolute', top: -20, right: -20,
            width: 80, height: 80, borderRadius: '50%',
            background: `radial-gradient(circle, ${data.color}12, transparent 70%)`,
            pointerEvents: 'none',
          }} />
          <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
            <Box sx={{
              width: 40, height: 40, borderRadius: '10px',
              background: `linear-gradient(135deg, ${data.color}20, ${data.color}08)`,
              border: `1px solid ${data.color}25`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: data.color,
              animation: `iconPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) both`,
              animationDelay: `${delay + 0.3}s`,
            }}>
              {data.icon}
            </Box>
            <Box sx={{
              display: 'flex', alignItems: 'center', gap: 0.5,
              px: 1, py: 0.25, borderRadius: '6px',
              bgcolor: data.change > 0 ? C.greenBg : C.redBg,
            }}>
              {data.change > 0
                ? <ArrowUpward sx={{ fontSize: 12, color: C.green }} />
                : <ArrowDownward sx={{ fontSize: 12, color: C.red }} />}
              <Typography sx={{
                fontFamily: MONO, fontSize: '0.7rem', fontWeight: 500,
                color: data.change > 0 ? C.green : C.red,
              }}>
                {Math.abs(data.change)}%
              </Typography>
            </Box>
          </Box>
          <Typography sx={{
            fontFamily: MONO, fontSize: '1.85rem', fontWeight: 600,
            color: C.text, lineHeight: 1, letterSpacing: '-0.02em',
            animation: `countUp 0.6s ease both ${delay + 0.3}s`,
          }}>
            {display}
          </Typography>
          <Typography sx={{
            fontFamily: FF, fontSize: '0.78rem', color: C.text3,
            mt: 0.75, fontWeight: 400, letterSpacing: '0.01em',
          }}>
            {data.label}
          </Typography>
        </Box>
      </GradientCard>
    </Grid>
  )
}

/* ── Mini Bar Chart ── */
function MiniBarChart({ data, days, delay = 0 }) {
  const maxVal = Math.max(...data)
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: 120, animation: `fadeUp 0.5s ease both ${delay}s` }}>
      {data.map((v, i) => (
        <Tooltip key={i} title={`${days[i]}: ${v}`} arrow>
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
            <Box sx={{
              width: '100%', borderRadius: '4px 4px 2px 2px',
              height: `${(v / maxVal) * 100}%`,
              minHeight: 4,
              background: v === maxVal ? G.primary : `${C.p1}30`,
              transition: 'all 0.3s ease',
              animation: `barFill 0.8s ease both ${0.6 + i * 0.08}s`,
              transformOrigin: 'bottom',
              '&:hover': { background: G.primary, boxShadow: `0 0 12px ${C.p1}40` },
            }} />
            <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.text3 }}>{days[i]}</Typography>
          </Box>
        </Tooltip>
      ))}
    </Box>
  )
}

/* ── Circular Progress Ring ── */
function ProgressRing({ value, color, size = 48, strokeWidth = 4 }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const [offset, setOffset] = useState(circumference)
  useEffect(() => {
    const timer = setTimeout(() => setOffset(circumference - (value / 100) * circumference), 300)
    return () => clearTimeout(timer)
  }, [value, circumference])
  return (
    <Box sx={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={C.border} strokeWidth={strokeWidth} />
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)' }} />
      </svg>
      <Typography sx={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: MONO, fontSize: '0.7rem', fontWeight: 600, color: C.text,
      }}>
        {value}%
      </Typography>
    </Box>
  )
}

/* ── Activity Bar (horizontal) ── */
function ActivityBar({ value, color, delay = 0 }) {
  return (
    <Box sx={{ height: 4, bgcolor: C.border, borderRadius: 2, overflow: 'hidden', flex: 1 }}>
      <Box sx={{
        height: '100%', borderRadius: 2,
        width: `${value}%`,
        bgcolor: color,
        animation: `barFill 1s ease both ${delay}s`,
        transformOrigin: 'left',
      }} />
    </Box>
  )
}

/* ── Live Clock ── */
function LiveClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  const h = time.getHours().toString().padStart(2, '0')
  const m = time.getMinutes().toString().padStart(2, '0')
  const s = time.getSeconds().toString().padStart(2, '0')
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
      {[h, m, s].map((unit, i) => (
        <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
          {i > 0 && <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', color: C.text3, animation: 'pulse 1s ease infinite' }}>:</Typography>}
          <Box sx={{
            bgcolor: C.raised, border: `1px solid ${C.border}`,
            borderRadius: '4px', px: 0.6, py: 0.2,
          }}>
            <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', fontWeight: 600, color: C.p2, letterSpacing: 1 }}>
              {unit}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  )
}

/* ── Command Palette Search ── */
function CommandSearch({ search, setSearch }) {
  return (
    <Box sx={{
      display: 'flex', alignItems: 'center', gap: 1,
      bgcolor: C.raised, border: `1px solid ${C.border}`,
      borderRadius: '10px', px: 1.5, py: 0.75,
      transition: 'all 0.25s ease',
      '&:focus-within': { borderColor: C.p1, boxShadow: `0 0 0 3px ${C.p1}12` },
    }}>
      <Search sx={{ fontSize: 18, color: C.text3 }} />
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search anything..."
        style={{
          background: 'none', border: 'none', outline: 'none',
          color: C.text, fontFamily: FF, fontSize: '0.82rem',
          width: 180, fontWeight: 400,
        }}
      />
      <Box sx={{
        display: 'flex', alignItems: 'center', gap: 0.3,
        bgcolor: C.elevated, borderRadius: '5px', px: 0.75, py: 0.15,
        border: `1px solid ${C.border}`,
      }}>
        <KeyboardCommandKey sx={{ fontSize: 11, color: C.text3 }} />
        <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text3, fontWeight: 500 }}>K</Typography>
      </Box>
    </Box>
  )
}

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function DesignTest() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('all')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // Calendar state
  const [calDate, setCalDate] = useState(new Date())
  const [calMonthKey, setCalMonthKey] = useState(0)
  const [calSlideDir, setCalSlideDir] = useState(1)
  const [calDialog, setCalDialog] = useState(false)
  const [calSelected, setCalSelected] = useState(null)

  const handleLogout = () => { localStorage.clear(); navigate('/login') }
  const sideW = sidebarOpen ? SIDEBAR_W : SIDEBAR_COLLAPSED

  // Live feed
  const [feed, setFeed] = useState(ACTIVITY_FEED.slice(0, 4))
  const feedIdx = useRef(0)
  useEffect(() => {
    const id = setInterval(() => {
      feedIdx.current = (feedIdx.current + 1) % ACTIVITY_FEED.length
      const item = ACTIVITY_FEED[feedIdx.current]
      setFeed(prev => [{ ...item, id: Date.now() }, ...prev].slice(0, 6))
    }, 4000)
    return () => clearInterval(id)
  }, [])

  // Current date
  const dateStr = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: C.bg, fontFamily: FF }}>
      <style>{KEYFRAMES}</style>

      {/* ═══ MESH BACKGROUND ═══ */}
      <Box sx={{
        position: 'fixed', inset: 0, background: G.mesh, pointerEvents: 'none', zIndex: 0,
      }} />

      {/* ═══ GRID PATTERN OVERLAY ═══ */}
      <Box sx={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, opacity: 0.03,
        backgroundImage: `linear-gradient(${C.text} 1px, transparent 1px), linear-gradient(90deg, ${C.text} 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      {/* ═══ SIDEBAR ═══ */}
      <Box sx={{
        position: 'fixed', top: 0, left: 0, bottom: 0,
        width: sideW, bgcolor: C.bg2,
        borderRight: `1px solid ${C.border}`,
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 20, display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Logo */}
        <Box sx={{
          height: 60, display: 'flex', alignItems: 'center', gap: 1.5,
          px: sidebarOpen ? 2.5 : 0, justifyContent: sidebarOpen ? 'flex-start' : 'center',
          borderBottom: `1px solid ${C.border}`,
        }}>
          <Box sx={{
            width: 32, height: 32, borderRadius: '8px',
            background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 20px ${C.p1}30`,
          }}>
            <Security sx={{ fontSize: 18, color: '#fff' }} />
          </Box>
          {sidebarOpen && (
            <Box>
              <Typography sx={{ fontFamily: FF, fontWeight: 700, fontSize: '0.95rem', color: C.text, letterSpacing: '-0.02em' }}>
                LexiNode
              </Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.58rem', color: C.text3, fontWeight: 400, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Judicial Platform
              </Typography>
            </Box>
          )}
        </Box>

        {/* Quick Stats in sidebar */}
        {sidebarOpen && (
          <Box sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${C.border}` }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { label: 'Online', val: '284', color: C.green },
                { label: 'Queue', val: '12', color: C.amber },
              ].map(s => (
                <Box key={s.label} sx={{ flex: 1, bgcolor: C.surface, borderRadius: '8px', p: 1, border: `1px solid ${C.border}` }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.3 }}>
                    <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: s.color }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.text3, fontWeight: 500 }}>{s.label}</Typography>
                  </Box>
                  <Typography sx={{ fontFamily: MONO, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>{s.val}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {/* Nav Sections */}
        <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', py: 1, '&::-webkit-scrollbar': { width: 0 } }}>
          {NAV_SECTIONS.map((section) => (
            <Box key={section.label} sx={{ mb: 0.5 }}>
              {sidebarOpen && (
                <Typography sx={{
                  fontFamily: FF, fontSize: '0.62rem', fontWeight: 600, color: C.text3,
                  textTransform: 'uppercase', letterSpacing: '0.1em',
                  px: 2.5, py: 0.75, mt: 0.5,
                }}>
                  {section.label}
                </Typography>
              )}
              <List sx={{ py: 0 }}>
                {section.items.map((item) => {
                  const active = item.active
                  return (
                    <ListItem key={item.text} disablePadding sx={{ px: 1, mb: 0.15 }}>
                      <Tooltip title={sidebarOpen ? '' : item.text} placement="right">
                        <ListItemButton
                          onClick={() => navigate(item.path)}
                          sx={{
                            borderRadius: '8px', minHeight: 38,
                            px: sidebarOpen ? 1.5 : 0,
                            justifyContent: sidebarOpen ? 'flex-start' : 'center',
                            position: 'relative', overflow: 'hidden',
                            bgcolor: active ? `${C.p1}12` : 'transparent',
                            '&:hover': { bgcolor: active ? `${C.p1}18` : C.surface },
                            '&::before': active ? {
                              content: '""', position: 'absolute', left: 0, top: '25%', bottom: '25%',
                              width: 3, borderRadius: 4, background: G.primary,
                            } : {},
                          }}
                        >
                          <ListItemIcon sx={{
                            minWidth: sidebarOpen ? 32 : 'auto',
                            color: active ? C.p2 : C.text3,
                            justifyContent: 'center',
                            '& .MuiSvgIcon-root': { fontSize: 19 },
                          }}>
                            {item.badge ? (
                              <Badge badgeContent={item.badge} sx={{
                                '& .MuiBadge-badge': {
                                  background: G.warm, color: '#fff',
                                  fontSize: '0.58rem', minWidth: 16, height: 16, fontWeight: 600,
                                }
                              }}>
                                {item.icon}
                              </Badge>
                            ) : item.icon}
                          </ListItemIcon>
                          {sidebarOpen && (
                            <ListItemText primary={item.text} primaryTypographyProps={{
                              fontFamily: FF, fontSize: '0.8rem', fontWeight: active ? 600 : 400,
                              color: active ? C.text : C.text2,
                              letterSpacing: '-0.01em',
                            }} />
                          )}
                          {sidebarOpen && active && (
                            <East sx={{ fontSize: 14, color: C.p2, ml: 1 }} />
                          )}
                        </ListItemButton>
                      </Tooltip>
                    </ListItem>
                  )
                })}
              </List>
            </Box>
          ))}
        </Box>

        {/* Collapse + Logout */}
        <Box sx={{ borderTop: `1px solid ${C.border}`, p: 1 }}>
          <ListItemButton onClick={() => setSidebarOpen(!sidebarOpen)} sx={{
            borderRadius: '8px', justifyContent: 'center', minHeight: 36,
            '&:hover': { bgcolor: C.surface },
          }}>
            <ChevronLeft sx={{
              fontSize: 18, color: C.text3,
              transition: 'transform 0.3s',
              transform: sidebarOpen ? 'rotate(0)' : 'rotate(180deg)',
            }} />
          </ListItemButton>
        </Box>
        <Box sx={{ borderTop: `1px solid ${C.border}`, p: 1 }}>
          <Tooltip title={sidebarOpen ? '' : 'Logout'} placement="right">
            <ListItemButton onClick={handleLogout} sx={{
              borderRadius: '8px', minHeight: 38,
              px: sidebarOpen ? 1.5 : 0, justifyContent: sidebarOpen ? 'flex-start' : 'center',
              '&:hover': { bgcolor: C.redBg },
            }}>
              <ListItemIcon sx={{ minWidth: sidebarOpen ? 32 : 'auto', color: C.text3, justifyContent: 'center' }}>
                <Logout sx={{ fontSize: 18 }} />
              </ListItemIcon>
              {sidebarOpen && <ListItemText primary="Logout" primaryTypographyProps={{ fontFamily: FF, fontSize: '0.8rem', color: C.text2 }} />}
            </ListItemButton>
          </Tooltip>
        </Box>
      </Box>

      {/* ═══ TOPBAR ═══ */}
      <Box sx={{
        position: 'fixed', top: 0, right: 0, left: sideW, height: 60,
        bgcolor: C.bg2, borderBottom: `1px solid ${C.border}`,
        display: 'flex', alignItems: 'center', px: 3, zIndex: 15,
        transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Greeting */}
        <Box>
          <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 600, color: C.text, letterSpacing: '-0.02em' }}>
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user.full_name?.split(' ')[0] || 'Admin'}
          </Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, fontWeight: 400 }}>
            {dateStr}
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <CommandSearch search={search} setSearch={setSearch} />

          <Divider orientation="vertical" flexItem sx={{ borderColor: C.border, my: 1.5 }} />

          {/* Status */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ position: 'relative', width: 8, height: 8 }}>
              <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: C.green }} />
              <Box sx={{ position: 'absolute', inset: -3, borderRadius: '50%', border: `2px solid ${C.green}`, animation: 'ripple 2s ease infinite' }} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 500, color: C.green }}>System Online</Typography>
          </Box>

          <LiveClock />

          <Divider orientation="vertical" flexItem sx={{ borderColor: C.border, my: 1.5 }} />

          {/* Notifications */}
          <IconButton size="small" sx={{
            color: C.text3, bgcolor: C.raised, border: `1px solid ${C.border}`,
            width: 34, height: 34, '&:hover': { color: C.text, borderColor: C.borderH },
          }}>
            <Badge badgeContent={5} sx={{
              '& .MuiBadge-badge': { background: G.warm, color: '#fff', fontSize: '0.6rem', minWidth: 16, height: 16, fontWeight: 600 }
            }}>
              <Notifications sx={{ fontSize: 18 }} />
            </Badge>
          </IconButton>

          {/* User */}
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 1,
            bgcolor: C.raised, border: `1px solid ${C.border}`,
            borderRadius: '10px', pl: 0.5, pr: 1.5, py: 0.5,
            cursor: 'pointer', transition: 'all 0.2s',
            '&:hover': { borderColor: C.borderH },
          }}>
            <Avatar sx={{
              width: 28, height: 28, fontSize: '0.7rem', fontFamily: FF, fontWeight: 600,
              background: G.primary, color: '#fff',
            }}>
              {user.full_name?.charAt(0) || 'A'}
            </Avatar>
            {sidebarOpen && (
              <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 500, color: C.text }}>
                {user.full_name?.split(' ')[0] || 'Admin'}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>

      {/* ═══ MAIN CONTENT ═══ */}
      <Box sx={{
        ml: `${sideW}px`, mt: '60px', flex: 1,
        p: 3, transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative', zIndex: 1,
      }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>

          {/* ═══ HEADER ═══ */}
          <Box sx={{ mb: 4, animation: 'fadeUp 0.4s ease both' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
              <Typography sx={{
                fontFamily: FF, fontSize: '1.6rem', fontWeight: 700, color: C.text,
                letterSpacing: '-0.03em', lineHeight: 1.2,
              }}>
                Design Laboratory
              </Typography>
              <Chip label="v3.0" size="small" sx={{
                height: 20, fontFamily: MONO, fontSize: '0.62rem', fontWeight: 600,
                background: G.primary, color: '#fff', letterSpacing: '0.02em',
              }} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, fontWeight: 400 }}>
              Premium component showcase with real-time data visualization
            </Typography>
          </Box>

          {/* ═══ STAT CARDS ═══ */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {STAT_DATA.map((d, i) => <StatCard key={d.label} data={d} delay={0.05 + i * 0.08} />)}
          </Grid>

          {/* ═══ ROW 2: Chart + Activity + System ═══ */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {/* Weekly Activity Chart */}
            <Grid item xs={12} md={5}>
              <GradientCard delay={0.4}>
                <Box sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
                    <Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>
                        Weekly Activity
                      </Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', color: C.text3, mt: 0.25 }}>
                        Case filings this week
                      </Typography>
                    </Box>
                    <IconButton size="small" sx={{ color: C.text3, '&:hover': { color: C.text } }}>
                      <MoreHoriz sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Box>
                  <MiniBarChart data={WEEKLY_ACTIVITY} days={DAYS} delay={0.5} />
                </Box>
              </GradientCard>
            </Grid>

            {/* Live Activity Feed */}
            <Grid item xs={12} md={4}>
              <GradientCard delay={0.5}>
                <Box sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Box sx={{ position: 'relative', width: 8, height: 8 }}>
                      <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: C.green }} />
                      <Box sx={{ position: 'absolute', inset: -2, borderRadius: '50%', border: `1.5px solid ${C.green}`, animation: 'ripple 2s ease infinite' }} />
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Live Feed
                    </Typography>
                  </Box>
                  <Stack spacing={0}>
                    {feed.slice(0, 5).map((item, i) => {
                      const typeColor = { success: C.green, error: C.red, warning: C.amber, info: C.sky }[item.type]
                      return (
                        <Box key={item.id || i} sx={{
                          display: 'flex', alignItems: 'flex-start', gap: 1, py: 1,
                          borderBottom: i < 4 ? `1px solid ${C.border}` : 'none',
                          animation: 'slideInLeft 0.3s ease both',
                        }}>
                          <Box sx={{ color: typeColor, mt: 0.25, flexShrink: 0 }}>{item.icon}</Box>
                          <Box sx={{ flex: 1, overflow: 'hidden' }}>
                            <Typography sx={{
                              fontFamily: FF, fontSize: '0.74rem', color: C.text2, fontWeight: 400,
                              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                            }}>
                              {item.text}
                            </Typography>
                            <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.text3, mt: 0.25 }}>
                              {item.time}
                            </Typography>
                          </Box>
                        </Box>
                      )
                    })}
                  </Stack>
                </Box>
              </GradientCard>
            </Grid>

            {/* System Health */}
            <Grid item xs={12} md={3}>
              <GradientCard delay={0.6}>
                <Box sx={{ p: 2.5 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 2 }}>
                    System Health
                  </Typography>
                  <Stack spacing={2}>
                    {SYSTEM_METRICS.map((m) => (
                      <Box key={m.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <ProgressRing value={m.value} color={m.color} size={42} strokeWidth={3.5} />
                        <Box>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 500, color: C.text }}>
                            {m.label}
                          </Typography>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text3 }}>
                            {m.value}% used
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </GradientCard>
            </Grid>
          </Grid>

          {/* ═══ ROW 3: Data Table ═══ */}
          <GradientCard delay={0.7} sx={{ mb: 3 }}>
            <Box>
              {/* Table Header */}
              <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 600, color: C.text }}>
                  User Directory
                </Typography>
                <Box sx={{ flexGrow: 1 }} />
                {/* Tabs */}
                <Box sx={{ display: 'flex', bgcolor: C.raised, borderRadius: '8px', p: '3px', border: `1px solid ${C.border}` }}>
                  {['all', 'active', 'pending'].map(t => (
                    <Box key={t} onClick={() => setActiveTab(t)} sx={{
                      px: 1.5, py: 0.5, borderRadius: '6px', cursor: 'pointer',
                      bgcolor: activeTab === t ? C.elevated : 'transparent',
                      transition: 'all 0.2s',
                    }}>
                      <Typography sx={{
                        fontFamily: FF, fontSize: '0.72rem', fontWeight: 500,
                        color: activeTab === t ? C.text : C.text3,
                        textTransform: 'capitalize',
                      }}>
                        {t}
                      </Typography>
                    </Box>
                  ))}
                </Box>
                <Button size="small" startIcon={<Add sx={{ fontSize: 15 }} />} sx={{
                  fontFamily: FF, background: G.primary, color: '#fff', fontWeight: 600,
                  borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem',
                  px: 2, boxShadow: `0 2px 12px ${C.p1}30`,
                  '&:hover': { boxShadow: `0 4px 20px ${C.p1}50` },
                }}>
                  Add User
                </Button>
              </Box>

              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {['User', 'Role', 'Cases', 'Activity', 'Status', 'Joined', ''].map((h, i) => (
                        <TableCell key={i} align={i === 6 ? 'right' : 'left'} sx={{
                          fontFamily: FF, color: C.text3, fontWeight: 600, fontSize: '0.68rem',
                          textTransform: 'uppercase', letterSpacing: '0.06em',
                          borderColor: C.border, py: 1.25, bgcolor: C.raised,
                        }}>
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {USERS_DATA.map((u, idx) => {
                      const rc = ROLE_CONFIG[u.role]
                      return (
                        <TableRow key={u.id} sx={{
                          animation: `fadeUp 0.3s ease both ${0.8 + idx * 0.05}s`,
                          '&:hover': { bgcolor: `${C.surface}` },
                          '&:last-child td': { border: 0 },
                        }}>
                          <TableCell sx={{ borderColor: C.border }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                              <Avatar sx={{
                                width: 32, height: 32, fontSize: '0.75rem', fontFamily: FF, fontWeight: 600,
                                background: `linear-gradient(135deg, ${rc.color}30, ${rc.color}10)`,
                                color: rc.color, border: `1px solid ${rc.color}30`,
                              }}>
                                {u.name.charAt(0)}
                              </Avatar>
                              <Box>
                                <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', fontWeight: 500, color: C.text }}>{u.name}</Typography>
                                <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>{u.email}</Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ borderColor: C.border }}>
                            <Chip label={rc.label} size="small" sx={{
                              fontFamily: FF, fontSize: '0.68rem', fontWeight: 500, height: 22,
                              bgcolor: rc.bg, color: rc.color, border: `1px solid ${rc.color}20`,
                            }} />
                          </TableCell>
                          <TableCell sx={{ borderColor: C.border }}>
                            <Typography sx={{ fontFamily: MONO, fontSize: '0.78rem', fontWeight: 500, color: C.text }}>
                              {u.cases}
                            </Typography>
                          </TableCell>
                          <TableCell sx={{ borderColor: C.border }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 100 }}>
                              <ActivityBar value={u.activity} color={u.activity > 80 ? C.green : u.activity > 50 ? C.amber : C.red} delay={0.8 + idx * 0.05} />
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3, minWidth: 28 }}>
                                {u.activity}%
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ borderColor: C.border }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                              {u.status === 'active' && <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: C.green }} />}
                              <Typography sx={{
                                fontFamily: FF, fontSize: '0.72rem', fontWeight: 500,
                                color: u.status === 'active' ? C.green : C.amber,
                                textTransform: 'capitalize',
                              }}>
                                {u.status}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell sx={{ borderColor: C.border }}>
                            <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3 }}>{u.date}</Typography>
                          </TableCell>
                          <TableCell align="right" sx={{ borderColor: C.border }}>
                            <Box sx={{ display: 'flex', gap: 0.5, justifyContent: 'flex-end' }}>
                              {[
                                { icon: <Visibility sx={{ fontSize: 15 }} />, hoverColor: C.sky },
                                { icon: <Edit sx={{ fontSize: 15 }} />, hoverColor: C.p2 },
                                { icon: <Delete sx={{ fontSize: 15 }} />, hoverColor: C.red },
                              ].map((btn, bi) => (
                                <IconButton key={bi} size="small" sx={{
                                  color: C.text3, width: 28, height: 28,
                                  '&:hover': { color: btn.hoverColor, bgcolor: `${btn.hoverColor}12` },
                                }}>
                                  {btn.icon}
                                </IconButton>
                              ))}
                            </Box>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </GradientCard>

          {/* ═══ ROW 4: Distribution + Form + Buttons ═══ */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {/* Case Distribution */}
            <Grid item xs={12} md={4}>
              <GradientCard delay={0.9}>
                <Box sx={{ p: 2.5 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 2.5 }}>
                    Case Distribution
                  </Typography>
                  {/* Visual bars */}
                  <Box sx={{ display: 'flex', height: 8, borderRadius: 4, overflow: 'hidden', mb: 2.5 }}>
                    {CASE_DISTRIBUTION.map((d, i) => (
                      <Box key={d.label} sx={{
                        width: `${d.value}%`, bgcolor: d.color,
                        animation: `barFill 0.8s ease both ${1 + i * 0.1}s`,
                        transformOrigin: 'left',
                      }} />
                    ))}
                  </Box>
                  <Stack spacing={1.25}>
                    {CASE_DISTRIBUTION.map((d) => (
                      <Box key={d.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ width: 8, height: 8, borderRadius: '3px', bgcolor: d.color, flexShrink: 0 }} />
                        <Typography sx={{ fontFamily: FF, fontSize: '0.76rem', color: C.text2, flex: 1 }}>{d.label}</Typography>
                        <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', fontWeight: 600, color: C.text }}>{d.value}%</Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </GradientCard>
            </Grid>

            {/* Create Form */}
            <Grid item xs={12} md={8}>
              <GradientCard delay={1.0}>
                <Box sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
                    <Box sx={{
                      width: 28, height: 28, borderRadius: '6px',
                      background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Add sx={{ fontSize: 16, color: '#fff' }} />
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>
                      Create New Entry
                    </Typography>
                  </Box>
                  <Grid container spacing={1.5}>
                    {[
                      { label: 'Full Name', placeholder: 'Enter full name' },
                      { label: 'Email', placeholder: 'email@example.com' },
                      { label: 'Phone', placeholder: '+91 XXXXX XXXXX' },
                      { label: 'Role', placeholder: 'Select role' },
                    ].map((f, i) => (
                      <Grid item xs={12} sm={6} key={f.label}>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', fontWeight: 500, color: C.text3, mb: 0.5 }}>
                          {f.label}
                        </Typography>
                        <Box sx={{
                          bgcolor: C.raised, border: `1px solid ${C.border}`, borderRadius: '8px',
                          px: 1.5, py: 1,
                          transition: 'all 0.2s',
                          '&:focus-within': { borderColor: C.p1, boxShadow: `0 0 0 3px ${C.p1}12` },
                        }}>
                          <input
                            placeholder={f.placeholder}
                            style={{
                              background: 'none', border: 'none', outline: 'none',
                              color: C.text, fontFamily: FF, fontSize: '0.8rem',
                              width: '100%', fontWeight: 400,
                            }}
                          />
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 1, mt: 2.5, pt: 2, borderTop: `1px solid ${C.border}` }}>
                    <Button sx={{
                      fontFamily: FF, color: C.text2, border: `1px solid ${C.border}`,
                      borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem', fontWeight: 500,
                      '&:hover': { bgcolor: C.surface, borderColor: C.borderH },
                    }}>
                      Cancel
                    </Button>
                    <Button sx={{
                      fontFamily: FF, background: G.primary, color: '#fff', fontWeight: 600,
                      borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem',
                      px: 3, boxShadow: `0 2px 12px ${C.p1}30`,
                      '&:hover': { boxShadow: `0 4px 20px ${C.p1}50` },
                    }}>
                      Create Entry
                    </Button>
                  </Box>
                </Box>
              </GradientCard>
            </Grid>
          </Grid>

          {/* ═══ ROW 5: Alerts + Dialog + Button Showcase ═══ */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {/* Alerts */}
            <Grid item xs={12} md={6}>
              <GradientCard delay={1.1}>
                <Box sx={{ p: 2.5 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 2 }}>
                    System Notifications
                  </Typography>
                  <Stack spacing={1}>
                    {[
                      { color: C.green, bg: C.greenBg, icon: <CheckCircle sx={{ fontSize: 16 }} />, msg: 'All systems operating normally' },
                      { color: C.red, bg: C.redBg, icon: <ErrorIcon sx={{ fontSize: 16 }} />, msg: 'Failed to sync 2 documents' },
                      { color: C.amber, bg: C.amberBg, icon: <Warning sx={{ fontSize: 16 }} />, msg: '3 lawyer verifications pending' },
                      { color: C.sky, bg: C.blueBg, icon: <Info sx={{ fontSize: 16 }} />, msg: 'Scheduled maintenance: March 10' },
                    ].map((a, i) => (
                      <Box key={i} sx={{
                        display: 'flex', alignItems: 'center', gap: 1.5,
                        bgcolor: a.bg, borderRadius: '8px', p: 1.5,
                        border: `1px solid ${a.color}15`,
                        animation: `fadeUp 0.3s ease both ${1.2 + i * 0.06}s`,
                      }}>
                        <Box sx={{ color: a.color, display: 'flex', flexShrink: 0 }}>{a.icon}</Box>
                        <Typography sx={{ fontFamily: FF, fontSize: '0.76rem', color: C.text2, fontWeight: 400 }}>
                          {a.msg}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>
              </GradientCard>
            </Grid>

            {/* Buttons + Dialog */}
            <Grid item xs={12} md={6}>
              <GradientCard delay={1.2}>
                <Box sx={{ p: 2.5 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 2 }}>
                    Action Palette
                  </Typography>
                  <Stack spacing={1.5}>
                    {/* Primary buttons */}
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Button sx={{
                        fontFamily: FF, background: G.primary, color: '#fff', fontWeight: 600,
                        borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem',
                        boxShadow: `0 2px 12px ${C.p1}30`,
                        '&:hover': { boxShadow: `0 4px 20px ${C.p1}50` },
                      }}>Primary</Button>
                      <Button sx={{
                        fontFamily: FF, background: G.accent, color: '#000', fontWeight: 600,
                        borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem',
                      }}>Accent</Button>
                      <Button sx={{
                        fontFamily: FF, background: G.warm, color: '#fff', fontWeight: 600,
                        borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem',
                      }}>Danger</Button>
                    </Stack>
                    {/* Secondary buttons */}
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Button sx={{
                        fontFamily: FF, color: C.text2, border: `1px solid ${C.border}`,
                        borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem', fontWeight: 500,
                        '&:hover': { bgcolor: C.surface, borderColor: C.borderH },
                      }}>Outlined</Button>
                      <Button sx={{
                        fontFamily: FF, color: C.text3, borderRadius: '8px', textTransform: 'none',
                        fontSize: '0.78rem', fontWeight: 500,
                        '&:hover': { bgcolor: C.surface },
                      }}>Ghost</Button>
                      <Button disabled sx={{
                        fontFamily: FF, bgcolor: C.raised, color: `${C.text3} !important`,
                        borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem', opacity: 0.4,
                      }}>Disabled</Button>
                    </Stack>
                    {/* Dialog trigger */}
                    <Divider sx={{ borderColor: C.border }} />
                    <Button onClick={() => setDialogOpen(true)} sx={{
                      fontFamily: FF, color: C.p2, border: `1px solid ${C.p1}40`,
                      borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem', fontWeight: 500,
                      '&:hover': { bgcolor: `${C.p1}12`, borderColor: C.p1 },
                    }}>
                      Open Confirmation Dialog
                    </Button>
                  </Stack>
                </Box>
              </GradientCard>
            </Grid>
          </Grid>

          {/* ═══ ROW 6: Chips + Tags ═══ */}
          <GradientCard delay={1.3} sx={{ mb: 3 }}>
            <Box sx={{ p: 2.5 }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 2 }}>
                Tags &amp; Labels
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {Object.entries(ROLE_CONFIG).map(([role, cfg]) => (
                  <Chip key={role} label={cfg.label} size="small" sx={{
                    fontFamily: FF, fontSize: '0.72rem', fontWeight: 500, height: 26,
                    bgcolor: cfg.bg, color: cfg.color, border: `1px solid ${cfg.color}20`,
                    '&::before': { content: '""', width: 6, height: 6, borderRadius: '50%', bgcolor: cfg.color, ml: 0.5, mr: -0.25 },
                  }} />
                ))}
                <Chip label="High Priority" size="small" sx={{
                  fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, height: 26,
                  background: G.warm, color: '#fff',
                }} />
                <Chip label="Verified" size="small" icon={<CheckCircle sx={{ fontSize: 14, color: `${C.green} !important` }} />} sx={{
                  fontFamily: FF, fontSize: '0.72rem', fontWeight: 500, height: 26,
                  bgcolor: C.greenBg, color: C.green, border: `1px solid ${C.green}20`,
                }} />
                <Chip label="System" size="small" sx={{
                  fontFamily: FF, fontSize: '0.72rem', fontWeight: 500, height: 26,
                  background: G.primary, color: '#fff',
                }} />
              </Stack>
            </Box>
          </GradientCard>

          {/* ═══ Skeleton Loading ═══ */}
          <GradientCard delay={1.4} sx={{ mb: 4 }}>
            <Box sx={{ p: 2.5 }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 2 }}>
                Loading State
              </Typography>
              <Stack spacing={1.5}>
                {[1, 0.65, 0.8].map((w, i) => (
                  <Box key={i} sx={{
                    height: 12, borderRadius: '4px', width: `${w * 100}%`,
                    background: `linear-gradient(90deg, ${C.raised} 25%, ${C.borderL}40 50%, ${C.raised} 75%)`,
                    backgroundSize: '200% 100%', animation: `shimmer 2s ease infinite ${i * 0.15}s`,
                  }} />
                ))}
                <Box sx={{ display: 'flex', gap: 1.5, mt: 1 }}>
                  <Box sx={{
                    width: 40, height: 40, borderRadius: '10px',
                    background: `linear-gradient(90deg, ${C.raised} 25%, ${C.borderL}40 50%, ${C.raised} 75%)`,
                    backgroundSize: '200% 100%', animation: 'shimmer 2s ease infinite',
                  }} />
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{
                      height: 10, borderRadius: '4px', width: '45%', mb: 1,
                      background: `linear-gradient(90deg, ${C.raised} 25%, ${C.borderL}40 50%, ${C.raised} 75%)`,
                      backgroundSize: '200% 100%', animation: 'shimmer 2s ease infinite 0.1s',
                    }} />
                    <Box sx={{
                      height: 8, borderRadius: '4px', width: '30%',
                      background: `linear-gradient(90deg, ${C.raised} 25%, ${C.borderL}40 50%, ${C.raised} 75%)`,
                      backgroundSize: '200% 100%', animation: 'shimmer 2s ease infinite 0.2s',
                    }} />
                  </Box>
                </Box>
              </Stack>
            </Box>
          </GradientCard>

        </Box>
      </Box>

      {/* ═══ CALENDAR SECTION ═══ */}
      {(() => {
        const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December']
        const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
        const TIERS = [
          { max: 0, color: 'transparent', glow: 'transparent', tag: '' },
          { max: 9, color: C.emerald, glow: `${C.emerald}18`, tag: 'Low' },
          { max: 20, color: C.amber, glow: `${C.amber}18`, tag: 'Moderate' },
          { max: Infinity, color: C.rose, glow: `${C.rose}18`, tag: 'Heavy' },
        ]
        const getTier = (count) => !count ? TIERS[0] : (TIERS.find(t => count <= t.max) || TIERS[3])

        // Demo hearing data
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
          15: [
            { id: 7, title: 'Patel vs. Insurance Corp', time: '10:00 AM', type: 'CIVIL', status: 'SCHEDULED', cnr: 'KL-2026-CV-1178' },
          ],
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
          25: [
            { id: 14, title: 'State vs. Iyer', time: '10:30 AM', type: 'CRIMINAL', status: 'SCHEDULED', cnr: 'KL-2026-CR-0589' },
          ],
        }

        // Build workload map from demo data
        const yr = calDate.getFullYear(), mo = calDate.getMonth()
        const workloadMap = {}
        Object.entries(DEMO_HEARINGS).forEach(([day, hs]) => {
          const d = new Date(yr, mo, parseInt(day))
          workloadMap[d.toDateString()] = hs.length
        })

        // Days array
        const daysInMonth = new Date(yr, mo + 1, 0).getDate()
        const startDay = new Date(yr, mo, 1).getDay()
        const days = []
        for (let i = 0; i < startDay; i++) days.push(null)
        for (let d = 1; d <= daysInMonth; d++) days.push(new Date(yr, mo, d))

        const isToday = (dt) => dt && dt.toDateString() === new Date().toDateString()
        const totalHearings = Object.values(workloadMap).reduce((a, b) => a + b, 0)
        const busyDays = Object.values(workloadMap).filter(v => v > 2).length
        const peakEntry = Object.entries(workloadMap).sort((a, b) => b[1] - a[1])[0]

        const handlePrev = () => { setCalSlideDir(-1); setCalMonthKey(k => k + 1); setCalDate(new Date(yr, mo - 1)) }
        const handleNext = () => { setCalSlideDir(1); setCalMonthKey(k => k + 1); setCalDate(new Date(yr, mo + 1)) }
        const handleDateClick = (dt) => { setCalSelected(dt); setCalDialog(true) }
        const selectedHearings = calSelected ? (DEMO_HEARINGS[calSelected.getDate()] || []) : []

        return (
          <Box sx={{ mt: 4, ml: `${sideW + 24}px`, mr: 3, transition: 'margin 0.3s ease' }}>
            {/* Calendar header */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5, animation: 'fadeUp 0.5s ease both' }}>
              <Box sx={{
                width: 38, height: 38, borderRadius: '10px', background: G.primary,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CalendarMonth sx={{ color: '#fff', fontSize: 20 }} />
              </Box>
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '1.3rem', fontWeight: 700, color: C.text, letterSpacing: '-0.02em' }}>
                  Court Calendar
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3 }}>
                  Hearing schedule & courtroom workload
                </Typography>
              </Box>
            </Box>

            {/* Mini stats */}
            <Grid container spacing={2} sx={{ mb: 2.5 }}>
              {[
                { label: 'This Month', value: totalHearings, icon: <Gavel sx={{ fontSize: 16 }} />, color: C.p2 },
                { label: 'Busy Days', value: busyDays, icon: <Warning sx={{ fontSize: 16 }} />, color: C.amber },
                { label: 'Peak Day', value: peakEntry ? peakEntry[1] : 0, icon: <TrendingUp sx={{ fontSize: 16 }} />, color: C.rose },
              ].map((stat, i) => (
                <Grid item xs={4} key={stat.label}>
                  <Box sx={{
                    background: C.surface, border: `1px solid ${C.border}`, borderRadius: '12px',
                    p: 1.5, display: 'flex', alignItems: 'center', gap: 1.5,
                    animation: `fadeUp 0.4s ease both ${0.1 + i * 0.08}s`,
                  }}>
                    <Box sx={{
                      width: 30, height: 30, borderRadius: '8px',
                      background: `${stat.color}15`, border: `1px solid ${stat.color}25`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color,
                    }}>{stat.icon}</Box>
                    <Box>
                      <Typography sx={{ fontFamily: MONO, fontSize: '1.05rem', fontWeight: 600, color: C.text, lineHeight: 1 }}>
                        {stat.value}
                      </Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>{stat.label}</Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Legend */}
            <Box sx={{ display: 'flex', gap: 2.5, mb: 2, px: 0.5, animation: 'fadeUp 0.4s ease both 0.3s' }}>
              {TIERS.slice(1).map(tier => (
                <Box key={tier.tag} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '3px', bgcolor: tier.color, boxShadow: `0 0 6px ${tier.color}50` }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.7rem', color: C.text3 }}>{tier.tag}</Typography>
                </Box>
              ))}
            </Box>

            {/* Calendar card */}
            <Box sx={{
              background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px',
              overflow: 'hidden', animation: 'fadeUp 0.5s ease both 0.15s',
            }}>
              {/* Month nav */}
              <Box sx={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                px: 3, py: 2, borderBottom: `1px solid ${C.border}`,
                background: `linear-gradient(180deg, ${C.raised}, ${C.surface})`,
              }}>
                <IconButton onClick={handlePrev} sx={{
                  color: C.text2, border: `1px solid ${C.border}`, borderRadius: '8px', width: 34, height: 34,
                  '&:hover': { background: C.raised, borderColor: C.borderL },
                }}><ChevronLeft sx={{ fontSize: 18 }} /></IconButton>
                <Typography key={calMonthKey} sx={{
                  fontFamily: FF, fontSize: '1.1rem', fontWeight: 600, color: C.text,
                  '--slide-dir': calSlideDir > 0 ? '20px' : '-20px',
                  animation: 'calSlideMonth 0.35s ease both',
                }}>
                  {MONTH_NAMES[calDate.getMonth()]} {calDate.getFullYear()}
                </Typography>
                <IconButton onClick={handleNext} sx={{
                  color: C.text2, border: `1px solid ${C.border}`, borderRadius: '8px', width: 34, height: 34,
                  '&:hover': { background: C.raised, borderColor: C.borderL },
                }}><ChevronRight sx={{ fontSize: 18 }} /></IconButton>
              </Box>

              {/* Day headers */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', px: 2, pt: 2, pb: 1 }}>
                {DAY_NAMES.map(d => (
                  <Typography key={d} sx={{
                    fontFamily: MONO, fontSize: '0.65rem', fontWeight: 500, color: C.text3,
                    textAlign: 'center', textTransform: 'uppercase', letterSpacing: '0.08em',
                  }}>{d}</Typography>
                ))}
              </Box>

              {/* Grid */}
              <Box key={calMonthKey} sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', p: 2, pt: 0.5 }}>
                {days.map((dt, idx) => {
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
                          minHeight: 80, borderRadius: '10px', cursor: 'pointer', position: 'relative',
                          background: today ? `${C.p1}10` : count ? tier.glow : 'transparent',
                          border: today ? `1.5px solid ${C.p1}60` : `1px solid ${count ? `${tier.color}20` : `${C.border}40`}`,
                          p: 1,
                          animation: `calCellIn 0.35s ease both ${cellDelay}s`,
                          transition: 'all 0.2s ease',
                          '--pulse-color': today ? `${C.p1}25` : 'transparent',
                          ...(today && { animation: `calCellIn 0.35s ease both ${cellDelay}s, calPulse 2.5s ease-in-out infinite 1s` }),
                          '&:hover': {
                            background: count ? `${tier.color}15` : C.raised,
                            borderColor: count ? `${tier.color}40` : C.borderL,
                            transform: 'translateY(-2px)',
                            boxShadow: count ? `0 4px 20px ${tier.color}15` : `0 4px 12px ${C.bg}80`,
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
                              animation: `calGavelBounce 0.5s cubic-bezier(0.34,1.56,0.64,1) both ${cellDelay + 0.2}s`,
                            }} />
                            <Box sx={{
                              fontFamily: MONO, fontSize: '0.65rem', fontWeight: 600,
                              color: C.bg, bgcolor: tier.color, borderRadius: '6px',
                              px: 0.6, py: 0.1, minWidth: 18, textAlign: 'center', lineHeight: 1.3,
                              animation: `calCountBounce 0.4s cubic-bezier(0.34,1.56,0.64,1) both ${cellDelay + 0.3}s`,
                            }}>{count}</Box>
                          </Box>
                        )}

                        {today && !count && (
                          <Box sx={{
                            position: 'absolute', bottom: 10, left: '50%', transform: 'translateX(-50%)',
                            width: 5, height: 5, borderRadius: '50%',
                            background: G.primary, boxShadow: `0 0 8px ${C.p2}60`,
                          }} />
                        )}
                      </Box>
                    </Tooltip>
                  )
                })}
              </Box>
            </Box>

            {/* Calendar dialog */}
            <Dialog
              open={calDialog}
              onClose={() => setCalDialog(false)}
              maxWidth="sm" fullWidth
              PaperProps={{ sx: {
                bgcolor: C.surface, backgroundImage: 'none',
                border: `1px solid ${C.border}`, borderRadius: '16px',
                animation: 'calDialogIn 0.35s ease both', overflow: 'hidden',
              } }}
            >
              <Box sx={{
                px: 3, py: 2.5,
                background: `linear-gradient(180deg, ${C.raised}, ${C.surface})`,
                borderBottom: `1px solid ${C.border}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
              }}>
                <Box>
                  <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 600, color: C.text, mb: 0.25 }}>
                    Daily Cause List
                  </Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>
                    {calSelected?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                  </Typography>
                </Box>
                <IconButton onClick={() => setCalDialog(false)} sx={{
                  color: C.text3, width: 30, height: 30,
                  border: `1px solid ${C.border}`, borderRadius: '8px',
                  '&:hover': { background: C.raised, color: C.text },
                }}><CloseIcon sx={{ fontSize: 16 }} /></IconButton>
              </Box>

              <Box sx={{ px: 3, py: 2.5, maxHeight: 480, overflow: 'auto' }}>
                {selectedHearings.length === 0 ? (
                  <Box sx={{ textAlign: 'center', py: 5, animation: 'fadeUp 0.3s ease both' }}>
                    <CalendarMonth sx={{ fontSize: 40, color: C.text3, mb: 1, opacity: 0.5 }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text3 }}>
                      No hearings scheduled for this date
                    </Typography>
                  </Box>
                ) : (
                  <>
                    <Box sx={{
                      display: 'flex', alignItems: 'center', gap: 1,
                      background: `${getTier(selectedHearings.length).color}10`,
                      border: `1px solid ${getTier(selectedHearings.length).color}25`,
                      borderRadius: '10px', px: 2, py: 1, mb: 2.5, animation: 'fadeUp 0.3s ease both',
                    }}>
                      <FiberManualRecord sx={{ fontSize: 8, color: getTier(selectedHearings.length).color }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>
                        <Box component="span" sx={{ fontWeight: 600, color: C.text, fontFamily: MONO }}>{selectedHearings.length}</Box>
                        {' '}hearing{selectedHearings.length > 1 ? 's' : ''} scheduled
                      </Typography>
                    </Box>

                    <Stack spacing={1.5}>
                      {selectedHearings.map((h, hi) => (
                        <Box key={h.id} sx={{
                          background: C.raised, border: `1px solid ${C.border}`, borderRadius: '10px', p: 2,
                          animation: `calHearingSlide 0.3s ease both ${0.05 + hi * 0.06}s`,
                          transition: 'all 0.2s ease',
                          '&:hover': { borderColor: C.borderL, background: C.elevated },
                        }}>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Box sx={{
                                fontFamily: MONO, fontSize: '0.65rem', fontWeight: 600,
                                color: C.p2, bgcolor: `${C.p1}15`, borderRadius: '6px',
                                width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center',
                              }}>{hi + 1}</Box>
                              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>
                                {h.title}
                              </Typography>
                            </Box>
                            <Box sx={{
                              display: 'flex', alignItems: 'center', gap: 0.5,
                              background: `${C.rose}12`, border: `1px solid ${C.rose}20`,
                              borderRadius: '6px', px: 1, py: 0.25,
                            }}>
                              <AccessTime sx={{ fontSize: 12, color: C.rose }} />
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.rose, fontWeight: 500 }}>
                                {h.time}
                              </Typography>
                            </Box>
                          </Box>
                          <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: C.text3, mb: 1 }}>
                            CNR: {h.cnr}
                          </Typography>
                          <Box sx={{ display: 'flex', gap: 0.75 }}>
                            <Box sx={{
                              fontFamily: FF, fontSize: '0.65rem', fontWeight: 500,
                              color: C.sky, bgcolor: `${C.sky}12`, border: `1px solid ${C.sky}20`,
                              borderRadius: '5px', px: 0.8, py: 0.2,
                            }}>{h.type}</Box>
                            <Box sx={{
                              fontFamily: FF, fontSize: '0.65rem', fontWeight: 500,
                              color: C.emerald, bgcolor: `${C.emerald}12`, border: `1px solid ${C.emerald}20`,
                              borderRadius: '5px', px: 0.8, py: 0.2,
                            }}>{h.status}</Box>
                          </Box>
                        </Box>
                      ))}
                    </Stack>
                  </>
                )}
              </Box>
            </Dialog>
          </Box>
        )
      })()}

      {/* ═══ DIALOG ═══ */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth
        slotProps={{ backdrop: { sx: { bgcolor: 'rgba(0,0,0,0.7)' } } }}
        PaperProps={{ sx: {
          bgcolor: C.surface, border: `1px solid ${C.border}`,
          borderRadius: '14px', backgroundImage: 'none',
        } }}>
        <DialogTitle sx={{ pb: 1, pt: 2.5, px: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
            <Box sx={{
              width: 28, height: 28, borderRadius: '6px',
              background: G.warm, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Warning sx={{ fontSize: 16, color: '#fff' }} />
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
            bgcolor: C.blueBg, borderRadius: '8px', p: 1.5,
            border: `1px solid ${C.sky}15`,
            display: 'flex', alignItems: 'center', gap: 1.5,
          }}>
            <Info sx={{ fontSize: 16, color: C.sky }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.76rem', color: C.sky }}>
              The user will be notified by email.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 2.5, py: 2, borderTop: `1px solid ${C.border}` }}>
          <Button onClick={() => setDialogOpen(false)} sx={{
            fontFamily: FF, color: C.text2, border: `1px solid ${C.border}`,
            borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem', fontWeight: 500,
            '&:hover': { bgcolor: C.surface },
          }}>
            Cancel
          </Button>
          <Button onClick={() => setDialogOpen(false)} sx={{
            fontFamily: FF, background: G.primary, color: '#fff', fontWeight: 600,
            borderRadius: '8px', textTransform: 'none', fontSize: '0.78rem',
            boxShadow: `0 2px 12px ${C.p1}30`,
            '&:hover': { boxShadow: `0 4px 20px ${C.p1}50` },
          }}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
