/* ═══════════════════════════════════════════════════════════════
   JUDGE PANEL — Shared Cosmic Purple Design System
   Extracted from the finalized JudgeDashboardTest design.
   Import { C, G, FF, MONO, KEYFRAMES, GlassCard, PageWrapper } in any judge page.
   ═══════════════════════════════════════════════════════════════ */
import { Box, Typography } from '@mui/material'

/* ── Fonts ── */
export const FF = "'Space Grotesk', sans-serif"
export const MONO = "'JetBrains Mono', monospace"

/* ── Color System ── */
export const C = {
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

/* ── Gradients ── */
export const G = {
  bg:      `linear-gradient(160deg, ${C.bg1} 0%, ${C.bg2} 40%, ${C.bg3} 70%, #220848 100%)`,
  primary: `linear-gradient(135deg, ${C.p1}, ${C.p2}, ${C.p3})`,
  hero:    `linear-gradient(135deg, ${C.p3}, ${C.p2}, ${C.p1}, ${C.pink})`,
  cool:    `linear-gradient(135deg, ${C.p4}, ${C.cyan})`,
  warm:    `linear-gradient(135deg, ${C.pink}, ${C.rose})`,
  danger:  `linear-gradient(135deg, ${C.rose}, ${C.pink})`,
}

/* ── CSS Keyframes ── */
export const KEYFRAMES = `
@keyframes jFadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes jFadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes jSlideIn {
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes jScaleIn {
  from { opacity: 0; transform: scale(0.9); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes jShimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
@keyframes jPulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.5; }
}
@keyframes jGlow {
  0%, 100% { box-shadow: 0 0 20px ${C.p2}45; }
  50%      { box-shadow: 0 0 40px ${C.p2}70; }
}
@keyframes jFloat {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-12px); }
}
@keyframes jSphereFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(40px, -60px) scale(1.05); }
  50%      { transform: translate(-30px, -80px) scale(0.95); }
  75%      { transform: translate(50px, -30px) scale(1.02); }
}
@keyframes jSphereFloat2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33%      { transform: translate(-50px, -70px) scale(1.08); }
  66%      { transform: translate(40px, -30px) scale(0.92); }
}
@keyframes jSphereFloat3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  25%      { transform: translate(60px, 30px) scale(0.93); }
  50%      { transform: translate(-40px, -50px) scale(1.07); }
  75%      { transform: translate(20px, 40px) scale(0.96); }
}
@keyframes jSpherePulse {
  0%, 100% { box-shadow: 0 0 40px ${C.p2}45, inset -12px -12px 24px rgba(0,0,0,0.4); }
  50%      { box-shadow: 0 0 60px ${C.p1}55, inset -12px -12px 24px rgba(0,0,0,0.4); }
}
@keyframes jStreak {
  0%   { transform: translate(-100%, -100%) rotate(-35deg); opacity: 0; }
  10%  { opacity: 1; }
  90%  { opacity: 1; }
  100% { transform: translate(200%, 200%) rotate(-35deg); opacity: 0; }
}
@keyframes jTwinkle {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50%      { opacity: 1; transform: scale(1); }
}
@keyframes jProfileOpen {
  0%   { opacity: 0; transform: scale(0); }
  60%  { opacity: 1; transform: scale(1.04); }
  80%  { transform: scale(0.97); }
  100% { opacity: 1; transform: scale(1); }
}
@keyframes jProfileClose {
  0%   { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0); }
}
@keyframes jBarGrow {
  0%   { transform: scaleY(0); opacity: 0.3; }
  60%  { transform: scaleY(1.08); opacity: 1; }
  80%  { transform: scaleY(0.96); }
  100% { transform: scaleY(1); opacity: 1; }
}
@keyframes jCountPop {
  0%   { opacity: 0; transform: translateY(8px) scale(0.7); }
  60%  { opacity: 1; transform: translateY(-2px) scale(1.05); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}
`

/* ── Reusable GlassCard ── */
export function GlassCard({ children, sx = {}, delay = 0, hover = true, ...props }) {
  return (
    <Box sx={{
      background: C.glass,
      backdropFilter: 'blur(16px)',
      border: `1px solid ${C.glassB}`,
      borderRadius: '20px',
      animation: `jFadeUp 0.5s ease both ${delay}s`,
      transition: 'all 0.3s ease',
      ...(hover && {
        '&:hover': {
          background: C.surfaceH,
          border: `1px solid rgba(168,85,247,0.2)`,
          boxShadow: `0 8px 40px rgba(168,85,247,0.08)`,
          transform: 'translateY(-2px)',
        },
      }),
      ...sx,
    }} {...props}>
      {children}
    </Box>
  )
}

/* ── GlowSphere (background decoration) ── */
export function GlowSphere({ size, color, color2, top, left, right, bottom, anim, delay = 0, opacity = 1, glow = true }) {
  return (
    <Box sx={{
      position: 'absolute', width: size, height: size, borderRadius: '50%',
      top, left, right, bottom,
      opacity, pointerEvents: 'none',
      animation: `${anim} ${18 + delay * 3}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
    }}>
      {glow && <Box sx={{
        position: 'absolute', inset: -size * 0.2, borderRadius: '50%',
        background: `radial-gradient(circle, ${color}35 0%, transparent 60%)`,
        animation: `jSpherePulse ${5 + delay}s ease-in-out infinite`,
      }} />}
      <Box sx={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${color2 || color}cc, ${color}99 40%, ${color}55 65%, ${color}22 85%, transparent)`,
        boxShadow: `0 0 ${size * 0.35}px ${color}30, inset -${size * 0.08}px -${size * 0.08}px ${size * 0.2}px rgba(0,0,0,0.4)`,
      }} />
      <Box sx={{
        position: 'absolute', top: '12%', left: '18%',
        width: '35%', height: '30%', borderRadius: '50%',
        background: `radial-gradient(ellipse, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.12) 40%, transparent 70%)`,
        transform: 'rotate(-20deg)',
      }} />
    </Box>
  )
}

/* ── Animated Background (used by PageWrapper and standalone pages) ── */
export function AnimatedBg() {
  return (
    <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <Box sx={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(ellipse 60% 50% at 15% 20%, ${C.p1}18 0%, transparent 100%),
          radial-gradient(ellipse 50% 40% at 85% 30%, ${C.p3}12 0%, transparent 100%),
          radial-gradient(ellipse 60% 50% at 50% 80%, ${C.pink}10 0%, transparent 100%)
        `,
      }} />
      <GlowSphere size={220} color={C.p1} color2={C.p2} top="5%" right="10%" anim="jSphereFloat1" delay={0} />
      <GlowSphere size={150} color={C.p2} color2={C.pink} top="18%" left="-2%" anim="jSphereFloat2" delay={1.5} />
      <GlowSphere size={280} color={C.pink} color2={C.p1} top="45%" right="-4%" anim="jSphereFloat3" delay={0.8} opacity={0.6} />
      <GlowSphere size={100} color={C.p3} color2={C.p2} top="60%" left="6%" anim="jSphereFloat1" delay={3} />
      <GlowSphere size={70} color={C.p2} color2={C.p3} top="72%" right="18%" anim="jSphereFloat2" delay={5} opacity={0.5} glow={false} />
      {[0, 1, 2, 3].map(i => (
        <Box key={`s-${i}`} sx={{
          position: 'absolute', top: `${10 + i * 22}%`, left: 0,
          width: '150%', height: '1px',
          background: `linear-gradient(90deg, transparent 0%, ${i % 2 === 0 ? C.p2 : C.pink}50 30%, rgba(255,255,255,0.4) 50%, ${i % 2 === 0 ? C.pink : C.p2}50 70%, transparent 100%)`,
          transform: 'rotate(-35deg)', transformOrigin: '0 0',
          animation: `jStreak ${7 + i * 2}s linear infinite`,
          animationDelay: `${i * 3}s`, opacity: 0,
        }} />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={`t-${i}`} sx={{
          position: 'absolute',
          top: `${Math.sin(i * 1.7) * 45 + 50}%`,
          left: `${Math.cos(i * 2.3) * 45 + 50}%`,
          width: 3, height: 3, borderRadius: '50%',
          bgcolor: i % 3 === 0 ? C.p2 : i % 3 === 1 ? C.pink : C.cyan,
          animation: `jTwinkle ${3 + (i % 4)}s ease-in-out infinite`,
          animationDelay: `${i * 0.5}s`,
        }} />
      ))}
    </Box>
  )
}

/* ── Page Wrapper (full-page scroll with bg) ── */
export function PageWrapper({ children }) {
  return (
    <Box sx={{ position: 'relative', fontFamily: FF }}>
      <style>{KEYFRAMES}</style>
      {children}
    </Box>
  )
}

/* ── Section Header ── */
export function SectionHeader({ label, title, delay = 0 }) {
  return (
    <Box sx={{ mb: 3, animation: `jFadeUp 0.5s ease both ${delay}s` }}>
      {label && (
        <Typography sx={{
          fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
          color: C.p2, textTransform: 'uppercase', letterSpacing: '0.15em', mb: 0.5,
        }}>
          {label}
        </Typography>
      )}
      <Typography sx={{
        fontFamily: FF, fontSize: 'clamp(1.3rem, 3vw, 1.8rem)', fontWeight: 700,
        color: C.text, letterSpacing: '-0.02em',
      }}>
        {title}
      </Typography>
    </Box>
  )
}

/* ── Status Badge ── */
export function StatusBadge({ label, color, bg }) {
  return (
    <Box component="span" sx={{
      fontFamily: FF, fontSize: '0.68rem', fontWeight: 600,
      color, bgcolor: bg, borderRadius: '8px', px: 1.2, py: 0.35,
      display: 'inline-block',
    }}>
      {label}
    </Box>
  )
}

/* ── Table styles ── */
export const tableHeaderSx = {
  fontFamily: FF, fontSize: '0.68rem', fontWeight: 700,
  color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em',
  borderBottom: `1px solid ${C.glassB}`,
  py: 1.5, bgcolor: 'rgba(255,255,255,0.02)',
}

export const tableCellSx = {
  fontFamily: FF, fontSize: '0.82rem', color: C.text,
  borderBottom: `1px solid ${C.glassB}`, py: 1.5,
}

export const tableRowHoverSx = {
  transition: 'background 0.2s',
  '&:hover': { bgcolor: C.surfaceH },
  cursor: 'pointer',
}
