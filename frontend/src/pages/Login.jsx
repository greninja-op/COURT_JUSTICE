import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';

/* ═══════════════════════════════════════════════════════
   THEME PALETTES — one per role (acc = accent matching each theme)
   ═══════════════════════════════════════════════════════ */
const PALETTES = {
  CIVILIAN: { p1: '#2563eb', p2: '#3b82f6', p3: '#60a5fa', acc: '#38bdf8', bg1: '#010818', bg2: '#0a1628', bg3: '#082048' },
  JUDGE:    { p1: '#c026d3', p2: '#a855f7', p3: '#c084fc', acc: '#f472b6', bg1: '#0f0518', bg2: '#160a24', bg3: '#1e0a38' },
  LAWYER:   { p1: '#e11d48', p2: '#f43f5e', p3: '#fb7185', acc: '#fbbf24', bg1: '#180108', bg2: '#220a14', bg3: '#2e0818' },
  ADMIN:    { p1: '#059669', p2: '#10b981', p3: '#34d399', acc: '#2dd4bf', bg1: '#010f08', bg2: '#081e14', bg3: '#0a2e1a' },
};

const C = {
  glass: 'rgba(255,255,255,0.04)',
  glassB: 'rgba(255,255,255,0.08)',
  surface: 'rgba(255,255,255,0.03)',
  text: '#e2e8f0',
  sub: '#94a3b8',
  muted: '#64748b',
  red: '#e11d48', red2: '#f43f5e',
  green2: '#10b981',
};
const FF = "'Space Grotesk', sans-serif";

/* ── keyframes — SAME float/streak/twinkle curves as all theme files ── */
const KEYFRAMES = `
@keyframes jSphereFloat1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50%      { transform: translate(30px, -50px) scale(1.06); }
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
@keyframes jGlowPulse {
  0%, 100% { opacity: 0.8; transform: scale(1); filter: brightness(1); }
  50%      { opacity: 1; transform: scale(1.08); filter: brightness(1.5); }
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
@keyframes cardEnter {
  0%   { opacity: 0; transform: translateX(-40px); }
  100% { opacity: 1; transform: translateX(0); }
}
@keyframes cardExit {
  0%   { opacity: 1; transform: translateX(0); }
  100% { opacity: 0; transform: translateX(-100%); }
}
`;

/* ── Sphere definitions — login vs dashboard positions ── */
const SPHERE_DEFS = [
  { size: 220, anim: 'jSphereFloat1', delay: 0,   op: 1,   glow: true,  cIdx: 0,
    login: { top: '2%',  right: '12%' },  dash: { top: '5%',  right: '10%' } },
  { size: 150, anim: 'jSphereFloat2', delay: 1.5, op: 1,   glow: true,  cIdx: 1,
    login: { top: '14%', left: '42%' },   dash: { top: '18%', left: '-2%' } },
  { size: 280, anim: 'jSphereFloat3', delay: 0.8, op: 0.6, glow: true,  cIdx: 2,
    login: { top: '50%', right: '2%' },   dash: { top: '45%', right: '-4%' } },
  { size: 100, anim: 'jSphereFloat1', delay: 3,   op: 1,   glow: true,  cIdx: 3,
    login: { top: '70%', left: '32%' },   dash: { top: '60%', left: '6%' } },
  { size: 70,  anim: 'jSphereFloat2', delay: 5,   op: 0.5, glow: false, cIdx: 4,
    login: { top: '32%', right: '38%' },  dash: { top: '72%', right: '18%' } },
];

/* ── GlowSphere — split transitions: position 1.2s, colour 3s ── */
function GlowSphere({ size, color, color2, top, left, right, bottom, anim, delay = 0, opacity: op = 1, glow = true }) {
  const c = color, c2 = color2 || color;
  return (
    <Box sx={{
      position: 'absolute', width: size, height: size, borderRadius: '50%',
      top, left, right, bottom, opacity: op, pointerEvents: 'none',
      animation: `${anim} ${18 + delay * 3}s ease-in-out infinite`,
      animationDelay: `${delay}s`,
      transition: 'top 1.2s cubic-bezier(0.4,0,0.2,1), left 1.2s cubic-bezier(0.4,0,0.2,1), right 1.2s cubic-bezier(0.4,0,0.2,1), bottom 1.2s cubic-bezier(0.4,0,0.2,1)',
    }}>
      {glow && <Box sx={{
        position: 'absolute', inset: -size * 0.25, borderRadius: '50%',
        background: `radial-gradient(circle, ${c}40 0%, ${c}18 40%, transparent 65%)`,
        boxShadow: `0 0 ${size * 0.4}px ${c}45, 0 0 ${size * 0.8}px ${c}20`,
        animation: `jGlowPulse ${5 + delay}s ease-in-out infinite`,
        transition: 'background 3s cubic-bezier(0.4,0,0.2,1), box-shadow 3s cubic-bezier(0.4,0,0.2,1)',
      }} />}
      <Box sx={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: `radial-gradient(circle at 35% 30%, ${c2}cc, ${c}99 40%, ${c}55 65%, ${c}22 85%, transparent)`,
        boxShadow: `0 0 ${size * 0.35}px ${c}30, inset -${size * 0.08}px -${size * 0.08}px ${size * 0.2}px rgba(0,0,0,0.4)`,
        transition: 'background 3s cubic-bezier(0.4,0,0.2,1), box-shadow 3s cubic-bezier(0.4,0,0.2,1)',
      }} />
      <Box sx={{
        position: 'absolute', top: '12%', left: '18%', width: '35%', height: '30%', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.12) 40%, transparent 70%)',
        transform: 'rotate(-20deg)',
      }} />
    </Box>
  );
}

/* ── Animated Background — spheres glide from login→dash positions on sign-in ── */
function AnimatedBg({ pal, transitioning }) {
  const { p1, p2, p3, acc, bg1, bg2, bg3 } = pal;
  const colorMap = [[p1, p2], [p2, acc], [acc, p1], [p3, p2], [p2, p3]];
  return (
    <Box sx={{
      position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
      background: `linear-gradient(160deg, ${bg1} 0%, ${bg2} 40%, ${bg3} 70%, ${bg1} 100%)`,
      transition: 'background 3s cubic-bezier(0.4, 0, 0.2, 1)',
    }}>
      <Box sx={{
        position: 'absolute', inset: 0, transition: 'background 3s cubic-bezier(0.4, 0, 0.2, 1)',
        background: `
          radial-gradient(ellipse 60% 50% at 15% 20%, ${p1}18 0%, transparent 100%),
          radial-gradient(ellipse 50% 40% at 85% 30%, ${p3}12 0%, transparent 100%),
          radial-gradient(ellipse 60% 50% at 50% 80%, ${acc}10 0%, transparent 100%)
        `,
      }} />
      {SPHERE_DEFS.map((s, i) => {
        const pos = transitioning ? s.dash : s.login;
        return (
          <GlowSphere key={i} size={s.size}
            color={colorMap[s.cIdx][0]} color2={colorMap[s.cIdx][1]}
            {...pos}
            anim={s.anim} delay={s.delay} opacity={s.op} glow={s.glow} />
        );
      })}
      {[0, 1, 2, 3].map(i => (
        <Box key={`s-${i}`} sx={{
          position: 'absolute', top: `${10 + i * 22}%`, left: 0,
          width: '150%', height: '1px',
          background: `linear-gradient(90deg, transparent 0%, ${i % 2 === 0 ? p2 : acc}50 30%, rgba(255,255,255,0.4) 50%, ${i % 2 === 0 ? acc : p2}50 70%, transparent 100%)`,
          transform: 'rotate(-35deg)', transformOrigin: '0 0',
          animation: `jStreak ${7 + i * 2}s linear infinite`,
          animationDelay: `${i * 3}s`, opacity: 0,
          transition: 'background 3s cubic-bezier(0.4,0,0.2,1)',
        }} />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <Box key={`t-${i}`} sx={{
          position: 'absolute',
          top: `${Math.sin(i * 1.7) * 45 + 50}%`,
          left: `${Math.cos(i * 2.3) * 45 + 50}%`,
          width: 3, height: 3, borderRadius: '50%',
          bgcolor: i % 3 === 0 ? p2 : i % 3 === 1 ? acc : p1,
          animation: `jTwinkle ${3 + (i % 4)}s ease-in-out infinite`,
          animationDelay: `${i * 0.5}s`,
          transition: 'background-color 3s cubic-bezier(0.4,0,0.2,1)',
        }} />
      ))}
    </Box>
  );
}

/* ── input style ──────────────────────────────── */
const inputSx = {
  fontFamily: FF, fontSize: '0.85rem', color: C.text,
  width: '100%', padding: '12px 14px', boxSizing: 'border-box',
  background: C.surface, border: `1px solid ${C.glassB}`,
  borderRadius: '10px', outline: 'none',
  transition: 'border-color 0.3s, box-shadow 0.3s',
};

/* ══════════════════════════════════════════════════
   LOGIN PAGE
   ══════════════════════════════════════════════════ */
export default function Login() {
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState('login'); // 'login' | 'register'

  // Role
  const [selectedRole, setSelectedRole] = useState('CIVILIAN');
  const pal = useMemo(() => PALETTES[selectedRole], [selectedRole]);

  // Login fields
  const [email, setEmail] = useState('');
  const [pass, setPass]   = useState('');
  const [err, setErr]     = useState('');
  const [loading, setLoading] = useState(false);

  // Register fields
  const [regName, setRegName]   = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPass, setRegPass]   = useState('');
  const [regConf, setRegConf]   = useState('');
  const [regErr, setRegErr]     = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  // Transition
  const [cardExiting, setCardExiting] = useState(false);

  // Reverse animation: if returning from a dashboard, start spheres at dash positions
  const [fromDash] = useState(() => {
    const flag = localStorage.getItem('fromDashboard');
    if (flag) { localStorage.removeItem('fromDashboard'); return true; }
    return false;
  });
  const [sphereAtDash, setSphereAtDash] = useState(fromDash);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (fromDash) {
      // Two rAF frames ensure the browser has painted spheres at dash positions first
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setSphereAtDash(false);
        });
      });
    }
  }, []);

  const focusH = (e) => { e.target.style.borderColor = pal.p2; e.target.style.boxShadow = `0 0 0 3px ${pal.p2}22`; };
  const blurH  = (e) => { e.target.style.borderColor = C.glassB; e.target.style.boxShadow = 'none'; };

  /* ── Roles config ──────────────────────────── */
  const roles = [
    { key: 'CIVILIAN', label: 'Civilian', icon: '👤' },
    { key: 'LAWYER',   label: 'Lawyer',   icon: '⚖️' },
    { key: 'JUDGE',    label: 'Judge',    icon: '🏛️' },
    { key: 'ADMIN',    label: 'Admin',    icon: '🛡️' },
  ];

  /* ── Login handler ─────────────────────────── */
  const handleLogin = async (e) => {
    e.preventDefault();
    setErr('');
    if (!email || !pass) { setErr('Please fill in all fields'); return; }
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      if (!res.ok) throw new Error('Login failed');
      const data = await res.json();
      const token = data.token;
      const role  = data.role || data.user?.role;
      if (!token || !role) { setErr('Invalid server response'); setLoading(false); return; }

      // Verify selected role matches actual role
      if (role !== selectedRole) {
        setErr(`Role mismatch. Your account is not registered as ${selectedRole}.`);
        setLoading(false);
        return;
      }

      localStorage.clear();
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('user', JSON.stringify(data));

      // Card slides out left + spheres glide to dashboard positions, then navigate
      setCardExiting(true);
      const paths = { JUDGE: '/judge', LAWYER: '/lawyer', ADMIN: '/admin' };
      setTimeout(() => {
        navigate(paths[role] || '/civilian', { replace: true });
      }, 1400);
    } catch {
      setErr('Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  /* ── Register handler ──────────────────────── */
  const handleRegister = async (e) => {
    e.preventDefault();
    setRegErr('');
    if (regPass !== regConf) { setRegErr('Passwords do not match'); return; }
    if (regPass.length < 6)  { setRegErr('Min 6 characters for password'); return; }
    setRegLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/auth/signup/civilian', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: regName, email: regEmail, password: regPass, phone: regPhone }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.message || 'Registration failed');
      }
      setRegSuccess(true);
      setRegLoading(false);
      setTimeout(() => {
        setMode('login');
        setTimeout(() => {
          setRegSuccess(false);
          setRegName(''); setRegEmail(''); setRegPhone(''); setRegPass(''); setRegConf(''); setRegErr('');
        }, 500);
      }, 2000);
    } catch (ex) {
      setRegErr(ex.message || 'Registration failed');
      setRegLoading(false);
    }
  };

  /* ── Label ─────────────────────────────────── */
  const Label = ({ children }) => (
    <Box component="label" sx={{
      fontFamily: FF, fontSize: '0.7rem', fontWeight: 600,
      color: C.sub, textTransform: 'uppercase', letterSpacing: '0.08em',
      mb: '5px', display: 'block',
    }}>{children}</Box>
  );

  /* ══════════════ RENDER ═══════════════════════ */
  return (
    <Box sx={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', fontFamily: FF, overflow: 'hidden' }}>
      <style>{KEYFRAMES}</style>
      <AnimatedBg pal={pal} transitioning={cardExiting || sphereAtDash} />

      {/* ── Left-aligned card container with enter/exit slide ── */}
      <Box sx={{
        position: 'relative', zIndex: 1, ml: { xs: 2, sm: 5, md: 8, lg: '8vw' },
        width: { xs: '92%', sm: 400, md: 420 },
        animation: cardExiting
          ? 'cardExit 0.65s cubic-bezier(0.4, 0, 0.2, 1) forwards'
          : mounted ? `cardEnter 0.7s ease-out ${fromDash ? '0.4s' : '0s'} both` : 'none',
      }}>
        {/* ── Glass Card ─────────────────────── */}
        <Box sx={{
          background: C.glass, border: `1px solid ${C.glassB}`,
          borderRadius: '22px', backdropFilter: 'blur(28px) saturate(1.4)',
          boxShadow: `0 8px 60px ${pal.p1}12, 0 0 1px ${pal.p2}30`,
          transition: 'box-shadow 1.8s ease',
          overflow: 'hidden',
        }}>

          {/* ─── Top accent bar ────────────── */}
          <Box sx={{
            height: 3, width: '100%',
            background: `linear-gradient(90deg, ${pal.p1}, ${pal.p2}, ${pal.p3})`,
            transition: 'background 1.8s ease',
          }} />

          <Box sx={{ p: '28px 28px 24px' }}>

            {/* ─── Header ──────────────────── */}
            <Box sx={{ mb: 2.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <Box sx={{ fontSize: '1.3rem' }}>⚖️</Box>
                <Box sx={{ fontSize: '1.2rem', fontWeight: 700, color: C.text, letterSpacing: '-0.02em' }}>
                  LexiNode
                </Box>
              </Box>
              <Box sx={{
                fontSize: '0.65rem', fontWeight: 600, color: C.muted,
                textTransform: 'uppercase', letterSpacing: '0.18em',
              }}>
                LexiNode Portal
              </Box>
            </Box>

            {/* ─── Mode tabs (Login / Register) ── */}
            <Box sx={{
              display: 'flex', gap: 0, mb: 2.5,
              background: 'rgba(255,255,255,0.03)', borderRadius: '10px',
              border: `1px solid ${C.glassB}`, overflow: 'hidden',
            }}>
              {['login', 'register'].map(m => (
                <Box key={m} onClick={() => { setMode(m); setErr(''); setRegErr(''); }}
                  sx={{
                    flex: 1, py: 0.9, textAlign: 'center', cursor: 'pointer',
                    fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
                    letterSpacing: '0.04em', textTransform: 'uppercase',
                    color: mode === m ? C.text : C.muted,
                    background: mode === m ? `${pal.p1}18` : 'transparent',
                    borderBottom: mode === m ? `2px solid ${pal.p2}` : '2px solid transparent',
                    transition: 'all 0.4s ease',
                    '&:hover': { color: C.text, background: 'rgba(255,255,255,0.03)' },
                  }}
                >{m === 'login' ? 'Sign In' : 'Register'}</Box>
              ))}
            </Box>

            {/* ════════════ LOGIN VIEW ════════════ */}
            <Box sx={{
              display: mode === 'login' ? 'flex' : 'none',
              flexDirection: 'column', gap: 1.8,
            }}>
              {/* Error */}
              {err && (
                <Box sx={{
                  p: '9px 12px', borderRadius: '8px', fontSize: '0.78rem',
                  background: `${C.red}12`, border: `1px solid ${C.red}35`, color: C.red2,
                  fontFamily: FF,
                }}>{err}</Box>
              )}

              <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
                <Box>
                  <Label>Username</Label>
                  <Box component="input" placeholder="Enter your username"
                    value={email} onChange={e => setEmail(e.target.value)}
                    onFocus={focusH} onBlur={blurH}
                    required autoFocus disabled={loading}
                    sx={inputSx} />
                </Box>
                <Box>
                  <Label>Password</Label>
                  <Box component="input" type="password" placeholder="Enter your password"
                    value={pass} onChange={e => setPass(e.target.value)}
                    onFocus={focusH} onBlur={blurH}
                    required disabled={loading}
                    sx={inputSx} />
                </Box>

                {/* ─── Role Selector ────────── */}
                <Box>
                  <Label>Select Role</Label>
                  <Box sx={{
                    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px',
                    background: 'rgba(255,255,255,0.02)', borderRadius: '12px',
                    border: `1px solid ${C.glassB}`, p: '6px',
                  }}>
                    {roles.map(r => {
                      const active = selectedRole === r.key;
                      const rPal = PALETTES[r.key];
                      return (
                        <Box key={r.key} onClick={() => setSelectedRole(r.key)}
                          sx={{
                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.3,
                            py: 0.8, borderRadius: '9px', cursor: 'pointer',
                            background: active ? `${rPal.p1}20` : 'transparent',
                            border: `1.5px solid ${active ? rPal.p2 : 'transparent'}`,
                            transition: 'all 0.4s ease',
                            '&:hover': {
                              background: active ? `${rPal.p1}25` : 'rgba(255,255,255,0.04)',
                              transform: 'translateY(-1px)',
                            },
                          }}>
                          <Box sx={{ fontSize: '1rem', lineHeight: 1 }}>{r.icon}</Box>
                          <Box sx={{
                            fontSize: '0.62rem', fontWeight: 600, fontFamily: FF,
                            color: active ? rPal.p2 : C.muted,
                            letterSpacing: '0.02em',
                            transition: 'color 0.4s ease',
                          }}>{r.label}</Box>
                        </Box>
                      );
                    })}
                  </Box>
                </Box>

                {/* ─── Sign In Button ──────── */}
                <Box component="button" type="submit" disabled={loading}
                  sx={{
                    mt: 0.5, fontFamily: FF, fontSize: '0.85rem', fontWeight: 600,
                    color: '#fff', padding: '13px', borderRadius: '12px',
                    background: `${pal.p1}cc`, border: `1px solid ${pal.p2}50`,
                    cursor: 'pointer', transition: 'all 0.4s ease',
                    opacity: loading ? 0.6 : 1,
                    '&:hover': {
                      background: pal.p1,
                      borderColor: pal.p2,
                      transform: 'translateY(-1px)',
                      boxShadow: `0 6px 28px ${pal.p1}35`,
                    },
                  }}>
                  {loading ? 'Verifying...' : 'Sign In'}
                </Box>
              </Box>
            </Box>

            {/* ════════════ REGISTER VIEW ════════════ */}
            <Box sx={{
              display: mode === 'register' ? 'flex' : 'none',
              flexDirection: 'column', gap: 1.5,
            }}>
              <Box sx={{
                fontSize: '0.68rem', color: C.muted, fontFamily: FF,
                textAlign: 'center', fontWeight: 500,
              }}>
                Create a civilian account
              </Box>

              {regSuccess && (
                <Box sx={{
                  p: '10px 14px', borderRadius: '8px', fontSize: '0.78rem',
                  background: `${C.green2}15`, border: `1px solid ${C.green2}40`, color: C.green2,
                  fontFamily: FF, textAlign: 'center',
                }}>Account created! Returning to login...</Box>
              )}

              {regErr && (
                <Box sx={{
                  p: '9px 12px', borderRadius: '8px', fontSize: '0.78rem',
                  background: `${C.red}12`, border: `1px solid ${C.red}35`, color: C.red2,
                  fontFamily: FF,
                }}>{regErr}</Box>
              )}

              <Box component="form" onSubmit={handleRegister} sx={{ display: 'flex', flexDirection: 'column', gap: 1.3 }}>
                <Box>
                  <Label>Full Name</Label>
                  <Box component="input" placeholder="Your full name"
                    value={regName} onChange={e => setRegName(e.target.value)}
                    onFocus={focusH} onBlur={blurH}
                    required disabled={regLoading || regSuccess} sx={inputSx} />
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <Box>
                    <Label>Email</Label>
                    <Box component="input" type="email" placeholder="Email"
                      value={regEmail} onChange={e => setRegEmail(e.target.value)}
                      onFocus={focusH} onBlur={blurH}
                      required disabled={regLoading || regSuccess} sx={inputSx} />
                  </Box>
                  <Box>
                    <Label>Phone</Label>
                    <Box component="input" type="tel" placeholder="Phone"
                      value={regPhone} onChange={e => setRegPhone(e.target.value)}
                      onFocus={focusH} onBlur={blurH}
                      required disabled={regLoading || regSuccess} sx={inputSx} />
                  </Box>
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <Box>
                    <Label>Password</Label>
                    <Box component="input" type="password" placeholder="Min 6 chars"
                      value={regPass} onChange={e => setRegPass(e.target.value)}
                      onFocus={focusH} onBlur={blurH}
                      required disabled={regLoading || regSuccess} sx={inputSx} />
                  </Box>
                  <Box>
                    <Label>Confirm</Label>
                    <Box component="input" type="password" placeholder="Re-enter"
                      value={regConf} onChange={e => setRegConf(e.target.value)}
                      onFocus={focusH} onBlur={blurH}
                      required disabled={regLoading || regSuccess} sx={inputSx} />
                  </Box>
                </Box>

                <Box component="button" type="submit" disabled={regLoading || regSuccess}
                  sx={{
                    mt: 0.3, fontFamily: FF, fontSize: '0.85rem', fontWeight: 600,
                    color: '#fff', padding: '12px', borderRadius: '12px',
                    background: `${PALETTES.CIVILIAN.p1}cc`, border: `1px solid ${PALETTES.CIVILIAN.p2}50`,
                    cursor: 'pointer', transition: 'all 0.3s',
                    opacity: (regLoading || regSuccess) ? 0.6 : 1,
                    '&:hover': {
                      background: PALETTES.CIVILIAN.p1,
                      transform: 'translateY(-1px)',
                      boxShadow: `0 6px 28px ${PALETTES.CIVILIAN.p1}35`,
                    },
                  }}>
                  {regLoading ? 'Creating...' : 'Create Account'}
                </Box>
              </Box>
            </Box>

          </Box>
        </Box>

        {/* ── Bottom credit ─── */}
        <Box sx={{
          mt: 2, textAlign: 'center', fontSize: '0.6rem', color: C.muted,
          fontFamily: FF, letterSpacing: '0.12em',
        }}>
          LEXINODE
        </Box>
      </Box>
    </Box>
  );
}
