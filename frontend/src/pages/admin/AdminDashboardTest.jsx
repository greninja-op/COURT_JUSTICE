import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Typography, Grid, TextField, Button, IconButton,
  Avatar, Tooltip, Badge, Switch, Chip, InputAdornment,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions,
  CircularProgress, Skeleton,
} from '@mui/material'
import {
  People, Gavel, Description, Storage, Search,
  Refresh, Visibility, Warning, CheckCircle, Cancel,
  History, Notifications, Palette, Security,
  Speed, TrendingUp, TrendingDown, FiberManualRecord,
  Close as CloseIcon, KeyboardArrowUp, Info,
  Error as ErrorIcon, PersonAdd, Settings,
  Dashboard as DashboardIcon, CalendarMonth,
  AccessTime, AccountBalance,
} from '@mui/icons-material'
import api from '../../api/axios'
import UserProfileModal from '../../components/UserProfileModal'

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
  p1:       '#c026d3',
  p2:       '#a855f7',
  p3:       '#7c3aed',
  p4:       '#6366f1',
  pink:     '#ec4899',
  rose:     '#f43f5e',
  cyan:     '#22d3ee',
  teal:     '#2dd4bf',
  amber:    '#fbbf24',
  emerald:  '#34d399',
  sky:      '#38bdf8',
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
   ROLE COLORS
   ═══════════════════════════════════════════════════════════════ */
const ROLE_COLORS = {
  ADMIN:    { color: C.pink, bg: 'rgba(236,72,153,0.15)' },
  JUDGE:    { color: C.amber, bg: 'rgba(251,191,36,0.12)' },
  LAWYER:   { color: C.sky, bg: 'rgba(56,189,248,0.12)' },
  CIVILIAN: { color: C.text3, bg: 'rgba(123,106,158,0.15)' },
}

const FEED_COLORS = {
  success: { color: C.green, bg: C.greenBg },
  info:    { color: C.sky, bg: C.blueBg },
  warning: { color: C.amber, bg: C.amberBg },
  error:   { color: C.red, bg: C.redBg },
}

/* ═══════════════════════════════════════════════════════════════
   CSS KEYFRAMES
   ═══════════════════════════════════════════════════════════════ */
const KEYFRAMES = `
@keyframes adFadeUp {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes adFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes adScaleIn {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes adCountUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes adShimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes adIconPop {
  0%   { transform: scale(0) rotate(-20deg); opacity: 0; }
  60%  { transform: scale(1.2) rotate(5deg); opacity: 1; }
  100% { transform: scale(1) rotate(0deg); opacity: 1; }
}
@keyframes adPulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.4; }
}
@keyframes adGlow {
  0%, 100% { box-shadow: 0 0 20px rgba(168,85,247,0.3); }
  50%      { box-shadow: 0 0 40px rgba(168,85,247,0.6); }
}
@keyframes adNavSlide {
  from { opacity: 0; transform: translateY(-20px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes adSphereFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1) rotate(0deg); }
  20%      { transform: translate(40px, -60px) scale(1.06) rotate(5deg); }
  40%      { transform: translate(-30px, -90px) scale(0.94) rotate(-3deg); }
  60%      { transform: translate(50px, -40px) scale(1.03) rotate(4deg); }
  80%      { transform: translate(-20px, -20px) scale(0.97) rotate(-2deg); }
}
@keyframes adSphereFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  30%      { transform: translate(-50px, -70px) scale(1.1); }
  70%      { transform: translate(40px, -30px) scale(0.9); }
}
@keyframes adSphereFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(60px, 30px) scale(0.92); }
  50%      { transform: translate(-40px, -50px) scale(1.08); }
  75%      { transform: translate(20px, 40px) scale(0.96); }
}
@keyframes adSpherePulse {
  0%, 100% { box-shadow: 0 0 40px rgba(168,85,247,0.3), inset -15px -15px 30px rgba(0,0,0,0.4); }
  50%      { box-shadow: 0 0 70px rgba(192,38,211,0.5), inset -15px -15px 30px rgba(0,0,0,0.4); }
}
@keyframes adStreak {
  0%   { transform: translate(-100%, -100%) rotate(-35deg); opacity: 0; }
  10%  { opacity: 1; }
  90%  { opacity: 1; }
  100% { transform: translate(200%, 200%) rotate(-35deg); opacity: 0; }
}
@keyframes adTwinkle {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50%      { opacity: 1; transform: scale(1); }
}
@keyframes adBarGrow {
  from { transform: scaleY(0); }
  to   { transform: scaleY(1); }
}
`

/* ═══════════════════════════════════════════════════════════════
   NAV SECTIONS
   ═══════════════════════════════════════════════════════════════ */
const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'users', label: 'Users' },
  { id: 'audit', label: 'Audit Logs' },
]

/* ═══════════════════════════════════════════════════════════════
   REUSABLE COMPONENTS
   ═══════════════════════════════════════════════════════════════ */
function GlowSphere({ size, color, top, left, right, bottom, anim, delay, opacity, glow }) {
  return (
    <Box sx={{
      position: 'absolute', top, left, right, bottom,
      width: size, height: size, borderRadius: '50%',
      background: `radial-gradient(circle at 35% 30%, ${color}60, ${color}30 50%, transparent 70%)`,
      animation: `${anim} ${18 + Math.random() * 12}s ease-in-out infinite`,
      animationDelay: `${delay || 0}s`,
      opacity: opacity || 0.5,
      ...(glow ? { boxShadow: `0 0 ${size * 0.4}px ${color}30`, animation: `${anim} ${18 + Math.random() * 12}s ease-in-out infinite, adSpherePulse 8s ease-in-out infinite` } : {}),
    }}>
      <Box sx={{
        position: 'absolute', top: '18%', left: '25%',
        width: '30%', height: '20%', borderRadius: '50%',
        background: 'rgba(255,255,255,0.3)',
        filter: 'blur(4px)',
        transform: 'rotate(-30deg)',
      }} />
      <Box sx={{
        position: 'absolute', bottom: '15%', right: '20%',
        width: '50%', height: '30%', borderRadius: '50%',
        background: `linear-gradient(135deg, transparent, ${color}15)`,
        filter: 'blur(6px)',
      }} />
    </Box>
  )
}

function GlassCard({ children, sx = {}, delay = 0, ...props }) {
  return (
    <Box sx={{
      background: C.glass,
      backdropFilter: 'blur(24px)',
      border: `1px solid ${C.glassB}`,
      borderRadius: '16px',
      p: 3,
      animation: `adFadeUp 0.5s ease both ${delay}s`,
      transition: 'all 0.3s ease',
      '&:hover': { background: C.surfaceH, borderColor: `${C.p2}25` },
      ...sx,
    }} {...props}>
      {children}
    </Box>
  )
}

function StatCard({ icon, label, value, sub, gradient, change, delay = 0, loading }) {
  return (
    <GlassCard delay={delay} sx={{ position: 'relative', overflow: 'hidden' }}>
      <Box sx={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100, borderRadius: '50%',
        background: gradient, opacity: 0.08, filter: 'blur(20px)',
      }} />
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{
          width: 42, height: 42, borderRadius: '12px',
          background: gradient, backgroundSize: '300% 300%',
          animation: 'adShimmer 6s ease infinite, adIconPop 0.5s ease both',
          animationDelay: `${delay}s`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {icon}
        </Box>
        {change !== undefined && (
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 0.3,
            color: change >= 0 ? C.green : C.red,
            fontSize: '0.7rem', fontFamily: MONO, fontWeight: 600,
          }}>
            {change >= 0 ? <TrendingUp sx={{ fontSize: 13 }} /> : <TrendingDown sx={{ fontSize: 13 }} />}
            {Math.abs(change)}%
          </Box>
        )}
      </Box>
      {loading ? (
        <Skeleton variant="rectangular" height={60} sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 1 }} />
      ) : (
        <>
          <Typography sx={{
            fontFamily: FF, fontSize: '1.8rem', fontWeight: 700,
            color: C.text, lineHeight: 1.1, mb: 0.5,
            animation: `adCountUp 0.4s ease both ${delay + 0.2}s`,
          }}>
            {value}
          </Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3, fontWeight: 500 }}>
            {label}
          </Typography>
          {sub && (
            <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.textD, mt: 0.5 }}>
              {sub}
            </Typography>
          )}
        </>
      )}
    </GlassCard>
  )
}

function ProgressRing({ value, color, size = 44, thickness = 4 }) {
  const r = (size - thickness) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={thickness} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={thickness}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 1s ease' }} />
      <text x={size / 2} y={size / 2} textAnchor="middle" dy="0.35em"
        style={{ transform: 'rotate(90deg)', transformOrigin: 'center', fill: color, fontSize: 10, fontFamily: MONO, fontWeight: 700 }}>
        {value}%
      </text>
    </svg>
  )
}


/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */
export default function AdminDashboardTest() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  // ─── Navigation state ───
  const [activeSection, setActiveSection] = useState('overview')
  const [showTop, setShowTop] = useState(false)
  const sectionRefs = useRef({})

  // ─── Data state ───
  const [stats, setStats] = useState(null)
  const [users, setUsers] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [usersLoading, setUsersLoading] = useState(false)
  const [logsLoading, setLogsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')

  // ─── Profile modal ───
  const [profileUserId, setProfileUserId] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)

  // ─── Live activity feed ───
  const [feedIndex, setFeedIndex] = useState(0)
  const ACTIVITY_FEED = [
    { type: 'success', text: 'Case #4821 verdict delivered', time: '2m ago', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
    { type: 'info', text: 'New lawyer registration: Adv. Meera K.', time: '5m ago', icon: <Info sx={{ fontSize: 14 }} /> },
    { type: 'warning', text: '3 hearings rescheduled for tomorrow', time: '12m ago', icon: <Warning sx={{ fontSize: 14 }} /> },
    { type: 'error', text: 'Document upload failed: Case #3917', time: '18m ago', icon: <ErrorIcon sx={{ fontSize: 14 }} /> },
    { type: 'info', text: 'System backup completed successfully', time: '25m ago', icon: <Info sx={{ fontSize: 14 }} /> },
    { type: 'success', text: 'Lawyer Adv. Sharma verified', time: '32m ago', icon: <CheckCircle sx={{ fontSize: 14 }} /> },
  ]

  /* ═══ SYSTEM METRICS (UI-only) ═══ */
  const SYSTEM_METRICS = [
    { label: 'CPU Load', value: 23, color: C.p2 },
    { label: 'Memory', value: 67, color: C.pink },
    { label: 'Storage', value: 45, color: C.teal },
    { label: 'Network', value: 12, color: C.sky },
  ]

  // ─── Scroll & intersection observer ───
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    SECTIONS.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  // ─── Feed auto-rotate ───
  useEffect(() => {
    const t = setInterval(() => setFeedIndex(p => (p + 1) % ACTIVITY_FEED.length), 4000)
    return () => clearInterval(t)
  }, [])

  // ─── Data fetching ───
  useEffect(() => {
    fetchStats()
    fetchUsers()
    fetchAuditLogs()
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await api.get('/admin/stats')
      setStats(response.data.stats)
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchUsers = async () => {
    try {
      setUsersLoading(true)
      const params = {}
      if (roleFilter !== 'ALL') params.role = roleFilter
      if (searchTerm) params.search = searchTerm
      const response = await api.get('/admin/users', { params })
      setUsers(response.data.users)
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setUsersLoading(false)
    }
  }

  const fetchAuditLogs = async () => {
    try {
      setLogsLoading(true)
      const response = await api.get('/admin/audit-logs', { params: { limit: 50 } })
      setAuditLogs(response.data.logs)
    } catch (error) {
      console.error('Error fetching audit logs:', error)
    } finally {
      setLogsLoading(false)
    }
  }

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      await api.patch(`/admin/users/${userId}/status`, { is_verified: !currentStatus })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, is_verified: !currentStatus } : u))
      fetchStats()
    } catch (error) {
      console.error('Error toggling user status:', error)
    }
  }

  const handleSearch = () => fetchUsers()
  const handleRoleFilterChange = (role) => {
    setRoleFilter(role)
    setTimeout(fetchUsers, 100)
  }
  const handleRefresh = () => { fetchStats(); fetchUsers(); fetchAuditLogs() }
  const handleLogout = () => { localStorage.clear(); navigate('/login') }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    })
  }

  const getRoleBadge = (role) => {
    const rc = ROLE_COLORS[role] || ROLE_COLORS.CIVILIAN
    return rc
  }

  const getActionColor = (action) => {
    if (action?.includes('VERIFIED') || action?.includes('ACTIVATED')) return C.green
    if (action?.includes('REJECTED') || action?.includes('DEACTIVATED')) return C.red
    return C.text3
  }

  return (
    <Box sx={{ minHeight: '100vh', background: G.bg, position: 'relative', overflow: 'hidden' }}>
      <style>{KEYFRAMES}</style>

      {/* ═══ ANIMATED BACKGROUND ═══ */}
      <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
        {/* Gradient Wash */}
        <Box sx={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(ellipse 80% 50% at 20% 80%, ${C.p3}15 0%, transparent 60%),
                       radial-gradient(ellipse 60% 40% at 80% 20%, ${C.p1}12 0%, transparent 50%)`,
        }} />

        {/* 3D Spheres */}
        <GlowSphere size={280} color={C.p1} top="5%" left="-5%" anim="adSphereFloat1" delay={0} opacity={0.35} glow />
        <GlowSphere size={200} color={C.p3} top="60%" right="-3%" anim="adSphereFloat2" delay={2} opacity={0.3} glow />
        <GlowSphere size={140} color={C.pink} top="35%" left="50%" anim="adSphereFloat3" delay={4} opacity={0.2} />
        <GlowSphere size={90} color={C.p2} top="80%" left="20%" anim="adSphereFloat1" delay={6} opacity={0.25} />
        <GlowSphere size={60} color={C.cyan} top="15%" right="25%" anim="adSphereFloat2" delay={3} opacity={0.2} />
        <GlowSphere size={40} color={C.amber} top="70%" right="40%" anim="adSphereFloat3" delay={5} opacity={0.15} />

        {/* Light Streaks */}
        {[0, 1, 2].map(i => (
          <Box key={`streak-${i}`} sx={{
            position: 'absolute', top: `${15 + i * 25}%`, left: 0,
            width: '150%', height: '1px',
            background: `linear-gradient(90deg, transparent, ${C.p2}30, transparent)`,
            animation: `adStreak ${12 + i * 3}s linear infinite`,
            animationDelay: `${i * 4}s`,
          }} />
        ))}

        {/* Twinkling Stars */}
        {Array.from({ length: 15 }).map((_, i) => (
          <Box key={`star-${i}`} sx={{
            position: 'absolute',
            top: `${10 + 80 * Math.sin(i * 0.7 + 1)}%`,
            left: `${5 + 90 * Math.cos(i * 0.9 + 2)}%`,
            width: 2, height: 2, borderRadius: '50%',
            bgcolor: '#fff',
            animation: `adTwinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }} />
        ))}

        {/* Dot grid */}
        <Box sx={{
          position: 'absolute', inset: 0, opacity: 0.015,
          backgroundImage: `radial-gradient(${C.text} 1px, transparent 1px)`,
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
        animation: 'adNavSlide 0.5s ease both',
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
              animation: 'adShimmer 6s ease infinite',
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
                  animation: `adNavSlide 0.3s ease both ${0.1 + i * 0.04}s`,
                  '&:hover': { color: C.text, bgcolor: 'rgba(255,255,255,0.05)' },
                }}
              >
                {s.label}
              </Box>
            ))}
          </Box>

          {/* Right actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Tooltip title="Refresh All">
              <IconButton onClick={handleRefresh} sx={{ color: C.text3, '&:hover': { color: C.p2 } }}>
                <Refresh sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <Tooltip title="Design Lab 2">
              <IconButton onClick={() => navigate('/admin/design-test-2')} sx={{ color: C.text3, '&:hover': { color: C.p2 } }}>
                <Palette sx={{ fontSize: 18 }} />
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
          {/* Hero */}
          <Box sx={{ mb: 5, animation: 'adFadeUp 0.6s ease both' }}>
            <Typography sx={{
              fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
              color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 1.5,
            }}>
              System Command Center
            </Typography>
            <Typography sx={{
              fontFamily: FF, fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700,
              background: G.hero, backgroundSize: '300% 300%',
              animation: 'adShimmer 8s ease infinite',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              lineHeight: 1.15, mb: 1,
            }}>
              Welcome back, {user.full_name?.split(' ')[0] || 'Admin'}
            </Typography>
            <Typography sx={{ fontFamily: FF, color: C.text3, fontSize: '0.9rem', maxWidth: 500 }}>
              Platform administration, user management, and system monitoring
            </Typography>
          </Box>

          {/* ─── Stat Cards ─── */}
          <Grid container spacing={2.5} sx={{ mb: 5 }}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                icon={<People sx={{ color: '#fff', fontSize: 20 }} />}
                label="Total Users" value={stats?.users?.total || 0}
                sub={`Lawyers: ${stats?.users?.lawyer || 0} · Judges: ${stats?.users?.judge || 0}`}
                gradient={`linear-gradient(135deg, ${C.p2}, ${C.p1})`}
                delay={0.1} loading={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                icon={<Warning sx={{ color: '#fff', fontSize: 20 }} />}
                label="Pending Verifications" value={stats?.users?.pendingLawyers || 0}
                sub={`Verified: ${stats?.users?.verifiedLawyers || 0}`}
                gradient={`linear-gradient(135deg, ${C.amber}, ${C.rose})`}
                delay={0.2} loading={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                icon={<Gavel sx={{ color: '#fff', fontSize: 20 }} />}
                label="Total Cases" value={stats?.cases?.total || 0}
                sub={`Filed: ${stats?.cases?.filed || 0} · Hearing: ${stats?.cases?.hearing || 0}`}
                gradient={`linear-gradient(135deg, ${C.p4}, ${C.p3})`}
                delay={0.3} loading={loading}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                icon={<Storage sx={{ color: '#fff', fontSize: 20 }} />}
                label="Documents Stored" value={stats?.storage?.totalDocuments || 0}
                sub="Evidence files in MinIO"
                gradient={`linear-gradient(135deg, ${C.teal}, ${C.emerald})`}
                delay={0.4} loading={loading}
              />
            </Grid>
          </Grid>

          {/* ─── Middle Row: Activity Feed + System Health ─── */}
          <Grid container spacing={2.5}>
            {/* Live Activity Feed */}
            <Grid item xs={12} md={7}>
              <GlassCard delay={0.3}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>
                    Live Activity
                  </Typography>
                  <Box sx={{
                    display: 'flex', alignItems: 'center', gap: 0.5,
                    px: 1, py: 0.3, borderRadius: '6px',
                    bgcolor: C.greenBg,
                  }}>
                    <FiberManualRecord sx={{ fontSize: 8, color: C.green, animation: 'adPulse 2s infinite' }} />
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.green }}>LIVE</Typography>
                  </Box>
                </Box>
                {ACTIVITY_FEED.map((item, i) => {
                  const fc = FEED_COLORS[item.type]
                  return (
                    <Box key={i} sx={{
                      display: 'flex', alignItems: 'center', gap: 1.5, py: 1,
                      borderBottom: i < ACTIVITY_FEED.length - 1 ? `1px solid ${C.glassB}` : 'none',
                      opacity: i === feedIndex ? 1 : 0.5,
                      transition: 'opacity 0.5s ease',
                    }}>
                      <Box sx={{
                        width: 24, height: 24, borderRadius: '8px',
                        bgcolor: fc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: fc.color,
                      }}>
                        {item.icon}
                      </Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text2, flex: 1 }}>
                        {item.text}
                      </Typography>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.textD }}>
                        {item.time}
                      </Typography>
                    </Box>
                  )
                })}
              </GlassCard>
            </Grid>

            {/* System Health */}
            <Grid item xs={12} md={5}>
              <GlassCard delay={0.4}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 2.5 }}>
                  System Health
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 2 }}>
                  {SYSTEM_METRICS.map((m, i) => (
                    <Box key={i} sx={{ textAlign: 'center' }}>
                      <ProgressRing value={m.value} color={m.color} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, mt: 1 }}>
                        {m.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </GlassCard>
            </Grid>
          </Grid>
        </Box>

        {/* ─── SECTION: Users ─── */}
        <Box id="users" sx={{ pt: 4, pb: 6 }}>
          <GlassCard delay={0.1}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: C.text }}>
                  User Management
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3, mt: 0.3 }}>
                  Manage all platform users and their access
                </Typography>
              </Box>
              <IconButton onClick={fetchUsers} sx={{ color: C.text3, '&:hover': { color: C.p2 } }}>
                <Refresh sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {/* Search Bar */}
            <Box sx={{ mb: 2.5, display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <TextField
                size="small"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: C.text3, fontSize: 18 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  flex: 1,
                  '& .MuiOutlinedInput-root': {
                    fontFamily: FF, fontSize: '0.8rem', color: C.text,
                    bgcolor: 'rgba(255,255,255,0.03)',
                    borderRadius: '10px',
                    '& fieldset': { borderColor: C.glassB },
                    '&:hover fieldset': { borderColor: `${C.p2}40` },
                    '&.Mui-focused fieldset': { borderColor: C.p2 },
                  },
                }}
              />
              <Button variant="contained" onClick={handleSearch} sx={{
                fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
                background: G.primary, borderRadius: '10px', textTransform: 'none',
                px: 3, '&:hover': { background: G.primary, filter: 'brightness(1.1)' },
              }}>
                Search
              </Button>
            </Box>

            {/* Role Filter Chips */}
            <Box sx={{ mb: 3, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {['ALL', 'CIVILIAN', 'LAWYER', 'JUDGE', 'ADMIN'].map((role) => {
                const rc = role === 'ALL' ? { color: C.p2, bg: C.violetBg } : (ROLE_COLORS[role] || ROLE_COLORS.CIVILIAN)
                const active = roleFilter === role
                return (
                  <Box key={role} onClick={() => handleRoleFilterChange(role)} sx={{
                    px: 1.5, py: 0.5, borderRadius: '8px', cursor: 'pointer',
                    fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
                    color: active ? rc.color : C.text3,
                    bgcolor: active ? rc.bg : 'transparent',
                    border: `1px solid ${active ? rc.color + '40' : C.glassB}`,
                    transition: 'all 0.2s ease',
                    '&:hover': { bgcolor: rc.bg, color: rc.color },
                  }}>
                    {role}
                  </Box>
                )
              })}
            </Box>

            {/* Users Table */}
            {usersLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress sx={{ color: C.p2 }} />
              </Box>
            ) : (
              <TableContainer sx={{ borderRadius: '12px', overflow: 'hidden' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'rgba(168,85,247,0.06)' }}>
                      {['Name', 'Email', 'Role', 'Phone', 'Employee ID', 'Bar Council', 'Status', 'Actions'].map(h => (
                        <TableCell key={h} sx={{
                          fontFamily: FF, fontSize: '0.7rem', fontWeight: 600, color: C.text2,
                          borderBottom: `1px solid ${C.glassB}`, py: 1.5,
                          ...(h === 'Status' || h === 'Actions' ? { textAlign: 'center' } : {}),
                        }}>
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {!users || users.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} sx={{ textAlign: 'center', py: 4, border: 'none' }}>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text3 }}>
                            No users found
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      users.map((u, i) => {
                        const rc = getRoleBadge(u?.role)
                        return (
                          <TableRow key={u?.id || i} sx={{
                            animation: `adFadeUp 0.3s ease both ${i * 0.03}s`,
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' },
                          }}>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}`, py: 1.5 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Avatar sx={{
                                  width: 28, height: 28, fontSize: '0.65rem',
                                  fontFamily: FF, fontWeight: 700,
                                  background: rc.bg, color: rc.color,
                                }}>
                                  {u?.full_name?.charAt(0) || '?'}
                                </Avatar>
                                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>
                                  {u?.full_name || 'N/A'}
                                </Typography>
                              </Box>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
                                {u?.email || 'N/A'}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Box sx={{
                                display: 'inline-block', px: 1, py: 0.3, borderRadius: '6px',
                                fontSize: '0.6rem', fontFamily: MONO, fontWeight: 700,
                                color: rc.color, bgcolor: rc.bg,
                              }}>
                                {u?.role || 'N/A'}
                              </Box>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: C.text2 }}>
                                {u?.phone || '—'}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: C.text2 }}>
                                {u?.employee_id || '—'}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              {u?.bar_council_id ? (
                                <Box sx={{
                                  display: 'inline-block', px: 1, py: 0.2, borderRadius: '6px',
                                  fontSize: '0.6rem', fontFamily: MONO, fontWeight: 600,
                                  color: C.sky, bgcolor: C.blueBg, border: `1px solid ${C.sky}20`,
                                }}>
                                  {u.bar_council_id}
                                </Box>
                              ) : (
                                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.textD }}>—</Typography>
                              )}
                            </TableCell>
                            <TableCell align="center" sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Switch
                                checked={u?.is_verified || false}
                                onChange={() => handleToggleUserStatus(u?.id, u?.is_verified)}
                                size="small"
                                sx={{
                                  '& .MuiSwitch-switchBase.Mui-checked': { color: C.green },
                                  '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { bgcolor: C.green },
                                  '& .MuiSwitch-track': { bgcolor: C.textD },
                                }}
                              />
                            </TableCell>
                            <TableCell align="center" sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Tooltip title="View Profile">
                                <IconButton size="small" onClick={() => { setProfileUserId(u?.id); setProfileOpen(true) }}
                                  sx={{ color: C.text3, '&:hover': { color: C.p2, bgcolor: C.violetBg } }}>
                                  <Visibility sx={{ fontSize: 16 }} />
                                </IconButton>
                              </Tooltip>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </GlassCard>
        </Box>

        {/* ─── SECTION: Audit Logs ─── */}
        <Box id="audit" sx={{ pt: 4, pb: 10 }}>
          <GlassCard delay={0.1}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: C.text }}>
                  Audit Stream
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3, mt: 0.3 }}>
                  Latest 50 system activity entries
                </Typography>
              </Box>
              <IconButton onClick={fetchAuditLogs} sx={{ color: C.text3, '&:hover': { color: C.p2 } }}>
                <Refresh sx={{ fontSize: 18 }} />
              </IconButton>
            </Box>

            {logsLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress sx={{ color: C.p2 }} />
              </Box>
            ) : (
              <TableContainer sx={{ borderRadius: '12px', overflow: 'hidden' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ bgcolor: 'rgba(168,85,247,0.06)' }}>
                      {['Timestamp', 'User', 'Role', 'Action', 'Entity', 'IP Address', 'Details'].map(h => (
                        <TableCell key={h} sx={{
                          fontFamily: FF, fontSize: '0.7rem', fontWeight: 600, color: C.text2,
                          borderBottom: `1px solid ${C.glassB}`, py: 1.5,
                        }}>
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {!auditLogs || auditLogs.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} sx={{ textAlign: 'center', py: 4, border: 'none' }}>
                          <Typography sx={{ fontFamily: FF, fontSize: '0.8rem', color: C.text3 }}>
                            No audit logs found
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ) : (
                      auditLogs.map((log, i) => {
                        const rc = getRoleBadge(log?.user_role)
                        return (
                          <TableRow key={log?.id || i} sx={{
                            animation: `adFadeUp 0.3s ease both ${i * 0.02}s`,
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.02)' },
                          }}>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text2 }}>
                                {formatDate(log?.created_at)}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text }}>
                                {log?.user_name || 'System'}
                              </Typography>
                              <Typography sx={{ fontFamily: FF, fontSize: '0.6rem', color: C.textD }}>
                                {log?.user_email || ''}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Box sx={{
                                display: 'inline-block', px: 1, py: 0.3, borderRadius: '6px',
                                fontSize: '0.6rem', fontFamily: MONO, fontWeight: 700,
                                color: rc.color, bgcolor: rc.bg,
                              }}>
                                {log?.user_role || 'SYSTEM'}
                              </Box>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Box sx={{
                                display: 'inline-block', px: 1, py: 0.3, borderRadius: '6px',
                                fontSize: '0.6rem', fontFamily: MONO, fontWeight: 600,
                                color: getActionColor(log?.action),
                                border: `1px solid ${getActionColor(log?.action)}30`,
                              }}>
                                {log?.action || 'N/A'}
                              </Box>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text3 }}>
                                {log?.entity_type || 'N/A'}
                                {log?.entity_id && ` #${log.entity_id}`}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text3 }}>
                                {log?.ip_address || 'N/A'}
                              </Typography>
                            </TableCell>
                            <TableCell sx={{ borderBottom: `1px solid ${C.glassB}` }}>
                              <Tooltip title={log?.details ? JSON.stringify(log.details, null, 2) : 'No details'}>
                                <Typography sx={{
                                  fontFamily: MONO, fontSize: '0.6rem', color: C.textD,
                                  maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                }}>
                                  {log?.details ? JSON.stringify(log.details) : '—'}
                                </Typography>
                              </Tooltip>
                            </TableCell>
                          </TableRow>
                        )
                      })
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </GlassCard>
        </Box>
      </Box>

      {/* ═══ BACK TO TOP ═══ */}
      {showTop && (
        <IconButton onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 50,
          width: 42, height: 42,
          background: G.primary, color: '#fff',
          animation: 'adScaleIn 0.3s ease both',
          '&:hover': { filter: 'brightness(1.2)' },
        }}>
          <KeyboardArrowUp />
        </IconButton>
      )}

      {/* ═══ USER PROFILE MODAL ═══ */}
      <UserProfileModal
        open={profileOpen}
        userId={profileUserId}
        onClose={() => setProfileOpen(false)}
        onRefresh={() => { fetchUsers(); fetchStats() }}
      />
    </Box>
  )
}
