import { useState, useEffect, useRef } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
  Box, Typography, Avatar, IconButton, Badge,
} from '@mui/material'
import {
  Dashboard as DashboardIcon, Gavel, FolderOpen,
  People, CalendarMonth, Person, DocumentScanner,
  Description, Notifications, Logout,
} from '@mui/icons-material'
import { C, G, FF, MONO, KEYFRAMES, AnimatedBg } from '../pages/lawyer/lawyerTheme'

const SIDEBAR_NAV = [
  { label: 'Dashboard',        icon: <DashboardIcon sx={{ fontSize: 16 }} />,   path: '/lawyer' },
  { label: 'My Docket',        icon: <Gavel sx={{ fontSize: 16 }} />,           path: '/lawyer/docket' },
  { label: 'File New Case',    icon: <FolderOpen sx={{ fontSize: 16 }} />,      path: '/lawyer/file-case' },
  { label: 'Clients',          icon: <People sx={{ fontSize: 16 }} />,          path: '/lawyer/clients' },
  { label: 'Calendar',         icon: <CalendarMonth sx={{ fontSize: 16 }} />,   path: '/lawyer/calendar' },
  { label: 'OCR Scanner',      icon: <DocumentScanner sx={{ fontSize: 16 }} />, path: '/lawyer/ocr-scanner' },
  { label: 'Template Builder', icon: <Description sx={{ fontSize: 16 }} />,     path: '/lawyer/template-builder' },
  { label: 'Profile',          icon: <Person sx={{ fontSize: 16 }} />,          path: '/lawyer/profile' },
]

export default function LawyerLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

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
    const handleClick = (e) => {
      if (
        profileRef.current && !profileRef.current.contains(e.target) &&
        avatarRef.current && !avatarRef.current.contains(e.target)
      ) close()
    }
    const handleScroll = () => close()
    document.addEventListener('mousedown', handleClick)
    window.addEventListener('scroll', handleScroll)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [profileOpen])

  const [exiting, setExiting] = useState(false)

  const handleLogout = () => {
    setExiting(true)
    setTimeout(() => { localStorage.clear(); localStorage.setItem('fromDashboard', 'true'); navigate('/login') }, 600)
  }

  const isActive = (path) => {
    if (path === '/lawyer') return location.pathname === '/lawyer'
    return location.pathname.startsWith(path)
  }

  return (
    <Box sx={{ minHeight: '100vh', background: G.bg, fontFamily: FF, position: 'relative', overflow: 'hidden' }}>
      <style>{KEYFRAMES}{`
@keyframes dashEnter { from { opacity:0; transform:translateX(60px) } to { opacity:1; transform:translateX(0) } }
@keyframes dashExit  { from { opacity:1; transform:translateX(0) } to { opacity:0; transform:translateX(60px) } }
      `}</style>
      <AnimatedBg />

      {/* ═══ LEFT FLOATING NAV LABELS ═══ */}
      <Box sx={{
        position: 'fixed', left: 14, top: '50%', transform: 'translateY(-50%)',
        zIndex: 90, display: 'flex', flexDirection: 'column', gap: 0.3,
        opacity: exiting ? 0 : 1, transition: 'opacity 0.4s ease',
      }}>
        {SIDEBAR_NAV.map((item, i) => {
          const active = isActive(item.path)
          return (
            <Typography
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{
                fontFamily: FF, fontWeight: active ? 600 : 500, cursor: 'pointer',
                fontSize: active ? '0.88rem' : '0.78rem',
                color: active ? C.p2 : C.text3,
                letterSpacing: '0.01em',
                py: 0.6, px: 0.5, borderRadius: '6px',
                transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
                transformOrigin: 'left center',
                textShadow: active ? `0 0 20px ${C.p2}40` : 'none',
                animation: `jSlideIn 0.4s ease both ${0.05 * i}s`,
                '&:hover': {
                  fontSize: '1.1rem', fontWeight: 600,
                  color: C.p2, pl: 1,
                  textShadow: `0 0 18px ${C.p2}35`,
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
            py: 0.6, px: 0.5, borderRadius: '6px', mt: 1,
            transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
            transformOrigin: 'left center',
            '&:hover': {
              fontSize: '1.1rem', fontWeight: 600,
              color: C.red,
              textShadow: `0 0 24px ${C.red}35`, pl: 1,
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
        animation: 'jFadeIn 0.5s ease both',
        opacity: exiting ? 0 : 1, transition: 'opacity 0.4s ease',
      }}>
        <IconButton sx={{ color: C.text3, '&:hover': { color: C.text } }}>
          <Badge badgeContent={3} sx={{
            '& .MuiBadge-badge': {
              bgcolor: C.amber, color: '#fff', fontSize: '0.55rem',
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
          {user.full_name?.charAt(0) || user.name?.charAt(0) || 'L'}
        </Avatar>
      </Box>

      {/* ═══ PROFILE POPUP ═══ */}
      {profileOpen && (
        <Box ref={profileRef} sx={{
          position: 'fixed', top: 60, right: 24, width: 330, zIndex: 200,
          borderRadius: '20px',
          background: C.glass, backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
          border: `1px solid ${C.glassB}`,
          boxShadow: `0 20px 60px rgba(0,0,0,0.45), 0 0 40px ${C.p2}10`,
          transformOrigin: 'top right',
          animation: profileClosing
            ? 'jProfileClose 0.28s ease forwards'
            : 'jProfileOpen 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
          overflow: 'hidden',
        }}>
          <Box sx={{
            px: 3, pt: 2.5, pb: 3,
            borderBottom: `1px solid ${C.glassB}`,
            bgcolor: 'rgba(255,255,255,0.02)', textAlign: 'center',
            position: 'relative',
            '&::before': {
              content: '""', position: 'absolute', top: 0, left: 0, right: 0,
              height: 3, background: G.primary, borderRadius: '20px 20px 0 0',
            },
          }}>
            <Avatar sx={{
              width: 52, height: 52, mx: 'auto', mb: 1.5,
              background: G.primary,
              fontFamily: FF, fontSize: '1.3rem', fontWeight: 700, color: '#fff',
              boxShadow: `0 4px 20px ${C.p2}30`,
            }}>
              {user.full_name?.charAt(0) || user.name?.charAt(0) || 'L'}
            </Avatar>
            <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text, mb: 0.5 }}>
              {user.full_name || user.name || 'Lawyer'}
            </Typography>
            <Box sx={{
              display: 'inline-block', fontFamily: FF, fontSize: '0.68rem', fontWeight: 600,
              color: C.p2, bgcolor: C.violetBg, borderRadius: '8px', px: 1.2, py: 0.35,
            }}>
              {user.role || 'LAWYER'}
            </Box>
          </Box>
          <Box sx={{ px: 2.5, py: 2 }}>
            {[
              { label: 'Email', value: user.email },
              { label: 'User ID', value: user.id ? `#${user.id}` : '—' },
              { label: 'Status', value: user.is_verified ? 'Verified' : 'Unverified', color: user.is_verified ? C.green : C.amber },
            ].map((row) => (
              <Box key={row.label} sx={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                py: 1, px: 1.5, mb: 0.5, borderRadius: '12px',
                bgcolor: C.surface, border: '1px solid transparent',
                transition: 'all 0.2s',
                '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}20` },
              }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {row.label}
                </Typography>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.75rem', fontWeight: 600, color: row.color || C.text }}>
                  {row.value || '—'}
                </Typography>
              </Box>
            ))}
          </Box>
          <Box sx={{ px: 2.5, pb: 2.5 }}>
            <Box onClick={handleLogout} sx={{
              py: 1, borderRadius: '12px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1,
              bgcolor: C.redBg, border: '1px solid rgba(248,113,113,0.15)',
              transition: 'all 0.2s',
              '&:hover': { bgcolor: 'rgba(248,113,113,0.18)', borderColor: 'rgba(248,113,113,0.3)', transform: 'translateY(-1px)' },
            }}>
              <Logout sx={{ fontSize: 15, color: C.red }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.red }}>
                Logout
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      {/* ═══ MAIN CONTENT AREA ═══ */}
      <Box sx={{
        position: 'relative', zIndex: 1, maxWidth: 1200, mx: 'auto', px: 3, py: 4,
        animation: exiting ? 'dashExit 0.55s cubic-bezier(0.4,0,0.2,1) forwards' : 'dashEnter 0.3s ease-out both',
      }}>
        <Outlet />
      </Box>
    </Box>
  )
}
