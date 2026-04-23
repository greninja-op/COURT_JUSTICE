/* ═══ Civilian Dashboard — Azure Glass Theme ═══ */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Skeleton } from '@mui/material';
import {
  Gavel as GavelIcon,
  FolderOpen as CasesIcon,
  HourglassEmpty as PendingIcon,
  CheckCircle as ClosedIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Person as FindLawyerIcon,
  CalendarToday as CalendarIcon,
  Notifications as NotifIcon,
  Description as DocIcon,
  VerifiedUser as VerifiedIcon,
} from '@mui/icons-material';
import api from '../../api/axios';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader, StatusBadge } from './civilianTheme';

export default function CivilianDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({ totalCases: 0, activeCases: 0, pendingCases: 0, closedCases: 0 });
  const [stats, setStats] = useState({ nextHearingDate: null, unreadNotices: 0 });

  const [activities] = useState([
    { id: 1, type: 'hearing', title: 'Hearing Scheduled', desc: 'Land Boundary Dispute — Feb 12, 2026 at 10:00 AM', date: '2 hours ago' },
    { id: 2, type: 'document', title: 'Document Verified', desc: 'Aadhaar card verification completed', date: '1 day ago' },
    { id: 3, type: 'notice', title: 'New Court Notice', desc: 'Notice issued for Consumer Complaint CIV-2026-0012', date: '2 days ago' },
    { id: 4, type: 'lawyer', title: 'Lawyer Linked', desc: 'Adv. Rahul Nair accepted your case', date: '3 days ago' },
  ]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [metricsRes, noticeRes] = await Promise.all([
          api.get('/dashboard/metrics').catch(() => ({ data: {} })),
          api.get('/notices/unread-count').catch(() => ({ data: { count: 0 } })),
        ]);
        if (metricsRes.data) {
          setMetrics({
            totalCases: metricsRes.data.totalCases || 0,
            activeCases: metricsRes.data.activeCases || 0,
            pendingCases: metricsRes.data.pendingCases || 0,
            closedCases: metricsRes.data.closedCases || 0,
          });
        }
        setStats(prev => ({ ...prev, unreadNotices: noticeRes.data?.count || 0 }));
      } catch (e) {
        console.error('Dashboard fetch error:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const actIcons = { hearing: <GavelIcon sx={{ fontSize: 18 }} />, document: <DocIcon sx={{ fontSize: 18 }} />, notice: <NotifIcon sx={{ fontSize: 18 }} />, lawyer: <VerifiedIcon sx={{ fontSize: 18 }} /> };
  const actColors = { hearing: C.p2, document: C.emerald, notice: C.amber, lawyer: C.cyan };

  const kpiCards = [
    { label: 'Total Cases', value: metrics.totalCases, icon: <CasesIcon />, gradient: G.primary },
    { label: 'Active Cases', value: metrics.activeCases, icon: <GavelIcon />, gradient: G.cool },
    { label: 'Pending', value: metrics.pendingCases, icon: <PendingIcon />, gradient: G.warm },
    { label: 'Closed', value: metrics.closedCases, icon: <ClosedIcon />, gradient: G.hero },
  ];

  const quickActions = [
    { label: 'File New Case', icon: <AddIcon />, path: '/civilian/file-case', gradient: G.primary },
    { label: 'Search Case Status', icon: <SearchIcon />, path: '/civilian/my-cases', gradient: G.cool },
    { label: 'Find a Lawyer', icon: <FindLawyerIcon />, path: '/civilian/legal-assistant', gradient: G.warm },
  ];

  return (
    <PageWrapper>
      {/* ─── Hero ─── */}
      <GlassCard sx={{ p: 0, mb: 4, overflow: 'hidden', position: 'relative' }} hover={false}>
        <Box sx={{ position: 'absolute', inset: 0, background: G.hero, opacity: 0.12 }} />
        <Box sx={{ position: 'relative', zIndex: 1, p: { xs: 3, md: 4 }, display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ width: 64, height: 64, borderRadius: '18px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 32px ${C.p1}40` }}>
            <CasesIcon sx={{ fontSize: 32, color: '#fff' }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 200 }}>
            <Typography sx={{ fontFamily: FF, fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, color: C.text, letterSpacing: '-0.03em' }}>
              Welcome Back
            </Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', color: C.text2, mt: 0.3 }}>
              Citizen Dashboard — Track your cases and legal activity
            </Typography>
          </Box>
          {/* Next Hearing Badge */}
          <GlassCard sx={{ px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 200 }} hover={false} delay={0.2}>
            <CalendarIcon sx={{ color: C.amber, fontSize: 22 }} />
            <Box>
              <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Next Hearing</Typography>
              <Typography sx={{ fontFamily: MONO, fontSize: '0.85rem', color: C.text, fontWeight: 700 }}>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Typography>
            </Box>
          </GlassCard>
        </Box>
      </GlassCard>

      {/* ─── KPI Cards ─── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 2.5, mb: 4 }}>
        {kpiCards.map((k, i) => (
          <GlassCard key={k.label} delay={0.1 + i * 0.08} sx={{ p: 2.5, position: 'relative', overflow: 'hidden' }}>
            <Box sx={{ position: 'absolute', top: -18, right: -18, width: 80, height: 80, borderRadius: '50%', background: k.gradient, opacity: 0.09 }} />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
              <Box sx={{ width: 38, height: 38, borderRadius: '12px', background: k.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Box sx={{ color: '#fff', display: 'flex' }}>{k.icon}</Box>
              </Box>
              <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{k.label}</Typography>
            </Box>
            {loading ? (
              <Skeleton variant="text" width={60} height={42} sx={{ bgcolor: 'rgba(255,255,255,0.06)' }} />
            ) : (
              <Typography sx={{ fontFamily: MONO, fontSize: '1.8rem', fontWeight: 800, color: C.text, animation: 'jCountPop 0.4s ease both', animationDelay: `${0.3 + i * 0.1}s` }}>
                {k.value}
              </Typography>
            )}
          </GlassCard>
        ))}
      </Box>

      {/* ─── Content Grid ─── */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 3 }}>

        {/* --- Recent Activity --- */}
        <Box>
          <SectionHeader label="Activity" title="Recent Updates" delay={0.3} />
          <GlassCard sx={{ p: 0, overflow: 'hidden' }} hover={false} delay={0.35}>
            {loading ? (
              <Box sx={{ p: 3 }}>{[1, 2, 3].map(i => <Skeleton key={i} height={56} sx={{ mb: 1, bgcolor: 'rgba(255,255,255,0.04)' }} />)}</Box>
            ) : (
              activities.map((a, i) => (
                <Box key={a.id} sx={{
                  display: 'flex', alignItems: 'flex-start', gap: 2,
                  px: 3, py: 2,
                  borderBottom: i < activities.length - 1 ? `1px solid ${C.glassB}` : 'none',
                  transition: 'background 0.2s',
                  '&:hover': { bgcolor: C.surfaceH },
                  animation: `jSlideIn 0.4s ease both ${0.4 + i * 0.06}s`,
                }}>
                  <Box sx={{
                    width: 36, height: 36, borderRadius: '10px',
                    bgcolor: `${actColors[a.type]}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: actColors[a.type], mt: 0.3,
                  }}>{actIcons[a.type]}</Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{a.title}</Typography>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text2, mt: 0.2 }}>{a.desc}</Typography>
                  </Box>
                  <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.text3, whiteSpace: 'nowrap', mt: 0.3 }}>{a.date}</Typography>
                </Box>
              ))
            )}
          </GlassCard>
        </Box>

        {/* --- Quick Actions --- */}
        <Box>
          <SectionHeader label="Actions" title="Quick Access" delay={0.4} />
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {quickActions.map((qa, i) => (
              <GlassCard key={qa.label} delay={0.45 + i * 0.08}
                sx={{ px: 3, py: 2.2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2, position: 'relative', overflow: 'hidden' }}
                onClick={() => navigate(qa.path)}
              >
                <Box sx={{ position: 'absolute', inset: 0, background: qa.gradient, opacity: 0.06 }} />
                <Box sx={{ width: 40, height: 40, borderRadius: '12px', background: qa.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <Box sx={{ color: '#fff', display: 'flex' }}>{qa.icon}</Box>
                </Box>
                <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: C.text, position: 'relative' }}>{qa.label}</Typography>
                <Box sx={{ ml: 'auto', fontFamily: FF, fontSize: '0.78rem', color: C.text3, position: 'relative' }}>→</Box>
              </GlassCard>
            ))}

            {/* Unread Notices Badge */}
            <GlassCard delay={0.7} sx={{ px: 3, py: 2.2, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 }}
              onClick={() => navigate('/civilian/notices')}
            >
              <Box sx={{ width: 40, height: 40, borderRadius: '12px', background: G.danger, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <NotifIcon sx={{ color: '#fff', fontSize: 20 }} />
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: C.text }}>Notices & Orders</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>
                  {stats.unreadNotices > 0 ? `${stats.unreadNotices} unread` : 'All caught up'}
                </Typography>
              </Box>
              {stats.unreadNotices > 0 && (
                <Box sx={{
                  minWidth: 24, height: 24, borderRadius: '12px',
                  background: G.danger, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: MONO, fontSize: '0.72rem', fontWeight: 700, color: '#fff',
                }}>
                  {stats.unreadNotices}
                </Box>
              )}
            </GlassCard>
          </Box>
        </Box>
      </Box>
    </PageWrapper>
  );
}
