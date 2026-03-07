/* ═══ Notices & Orders — Azure Glass Theme ═══ */
import { useState, useEffect } from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import {
  Search as SearchIcon,
  Gavel as GavelIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Close as CloseIcon,
  Notifications as NotifIcon,
  CheckCircle as CheckIcon,
  DoneAll as DoneAllIcon,
} from '@mui/icons-material';
import api from '../../api/axios';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader, StatusBadge } from './civilianTheme';

export default function Notices() {
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [notices, setNotices] = useState([]);

  useEffect(() => { fetchNotices(); }, []);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const response = await api.get('/notices');
      if (response.data.success) {
        const mapped = response.data.notices.map(n => ({
          id: n.id,
          type: mapType(n.type),
          title: n.title,
          caseId: n.cnr_number || 'N/A',
          date: new Date(n.issued_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
          read: n.read_status,
          severity: mapSeverity(n.type),
          body: n.message,
        }));
        setNotices(mapped);
      }
    } catch (error) {
      console.error('Failed to fetch notices:', error);
    } finally {
      setLoading(false);
    }
  };

  const mapType = (t) => t === 'SUMMONS' ? 'Urgent' : t === 'JUDGMENT' ? 'Judgment' : 'Info';
  const mapSeverity = (t) => t === 'SUMMONS' ? 'error' : t === 'JUDGMENT' ? 'success' : 'info';

  const filteredNotices = notices.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.caseId.toLowerCase().includes(searchQuery.toLowerCase());
    let matchTab = true;
    if (activeTab === 1) matchTab = !n.read;
    if (activeTab === 2) matchTab = n.type === 'Judgment';
    if (activeTab === 3) matchTab = n.type === 'Urgent';
    return matchSearch && matchTab;
  });

  const handleOpen = async (notice) => {
    setSelectedNotice(notice);
    if (!notice.read) {
      try {
        await api.patch(`/notices/${notice.id}/read`);
        setNotices(notices.map(n => n.id === notice.id ? { ...n, read: true } : n));
      } catch (e) { console.error('Failed to mark notice as read:', e); }
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.patch('/notices/mark-all-read');
      setNotices(notices.map(n => ({ ...n, read: true })));
    } catch (e) { console.error('Failed to mark all:', e); }
  };

  const getIcon = (type) => type === 'Urgent' ? <WarningIcon sx={{ fontSize: 20 }} /> : type === 'Judgment' ? <GavelIcon sx={{ fontSize: 20 }} /> : <InfoIcon sx={{ fontSize: 20 }} />;
  const sevColor = (s) => s === 'error' ? C.red : s === 'success' ? C.emerald : C.p2;
  const sevBg = (s) => s === 'error' ? C.redBg : s === 'success' ? C.greenBg : C.blueBg;
  const unreadCount = notices.filter(n => !n.read).length;
  const tabs = ['All', 'Unread', 'Judgments', 'Urgent'];

  return (
    <PageWrapper>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
        <Box sx={{ position: 'relative' }}>
          <Box sx={{ width: 48, height: 48, borderRadius: '14px', background: G.primary, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <NotifIcon sx={{ color: '#fff', fontSize: 24 }} />
          </Box>
          {unreadCount > 0 && (
            <Box sx={{ position: 'absolute', top: -6, right: -6, minWidth: 20, height: 20, borderRadius: '10px', background: G.danger, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: '0.6rem', fontWeight: 700, color: '#fff', px: 0.5 }}>
              {unreadCount}
            </Box>
          )}
        </Box>
        <Box>
          <SectionHeader title="Notices & Orders" />
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, mt: -2 }}>Official updates from the Court Registry</Typography>
        </Box>
      </Box>

      {/* Toolbar */}
      <GlassCard sx={{ p: 2.5, mb: 3, mt: 3 }} hover={false} delay={0.1}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          <Box sx={{ flex: 1, minWidth: 250, display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: C.surface, borderRadius: '12px', border: `1px solid ${C.glassB}`, px: 2, py: 1 }}>
            <SearchIcon sx={{ color: C.text3, fontSize: 20 }} />
            <Box component="input" placeholder="Search by Case Number or Keyword..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ border: 'none', outline: 'none', bgcolor: 'transparent', fontFamily: FF, fontSize: '0.82rem', color: C.text, flex: 1, '&::placeholder': { color: C.text3 } }} />
          </Box>
          <Box onClick={handleMarkAllRead}
            sx={{
              px: 2.5, py: 1, borderRadius: '12px', border: `1px solid ${C.glassB}`,
              fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: unreadCount === 0 ? C.textD : C.text,
              cursor: unreadCount === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', gap: 1,
              opacity: unreadCount === 0 ? 0.5 : 1,
              transition: 'all 0.2s', '&:hover': unreadCount > 0 ? { borderColor: C.p2, bgcolor: C.surfaceH } : {},
            }}>
            <DoneAllIcon sx={{ fontSize: 18 }} /> Mark All Read
          </Box>
        </Box>

        {/* Tab pills */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          {tabs.map((t, i) => (
            <Box key={t} onClick={() => setActiveTab(i)}
              sx={{
                px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
                fontFamily: FF, fontSize: '0.75rem', fontWeight: 600,
                background: activeTab === i ? G.primary : C.surface,
                color: activeTab === i ? '#fff' : C.text2,
                border: `1px solid ${activeTab === i ? 'transparent' : C.glassB}`,
                transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 0.8,
                '&:hover': { borderColor: `${C.p2}40` },
              }}>
              {t}
              {t === 'Unread' && unreadCount > 0 && (
                <Box sx={{ minWidth: 18, height: 18, borderRadius: '9px', background: activeTab === 1 ? 'rgba(255,255,255,0.3)' : G.danger, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: '0.58rem', fontWeight: 700, color: '#fff' }}>
                  {unreadCount}
                </Box>
              )}
            </Box>
          ))}
        </Box>
      </GlassCard>

      {/* Notice List */}
      <GlassCard sx={{ p: 0, overflow: 'hidden' }} hover={false} delay={0.2}>
        {loading ? (
          <Box sx={{ p: 3 }}>{[1, 2, 3].map(i => <Skeleton key={i} height={64} sx={{ mb: 1, bgcolor: 'rgba(255,255,255,0.04)' }} />)}</Box>
        ) : filteredNotices.length > 0 ? (
          filteredNotices.map((n, i) => (
            <Box key={n.id} onClick={() => handleOpen(n)}
              sx={{
                display: 'flex', alignItems: 'center', gap: 2,
                px: 3, py: 2.2, cursor: 'pointer',
                borderLeft: `4px solid ${sevColor(n.severity)}`,
                bgcolor: n.read ? 'transparent' : `${C.p2}06`,
                borderBottom: i < filteredNotices.length - 1 ? `1px solid ${C.glassB}` : 'none',
                transition: 'all 0.2s',
                '&:hover': { bgcolor: C.surfaceH },
                animation: `jSlideIn 0.3s ease both ${0.25 + i * 0.04}s`,
              }}>
              {/* Icon */}
              <Box sx={{ width: 38, height: 38, borderRadius: '10px', bgcolor: sevBg(n.severity), display: 'flex', alignItems: 'center', justifyContent: 'center', color: sevColor(n.severity), flexShrink: 0 }}>
                {getIcon(n.type)}
              </Box>
              {/* Content */}
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: n.read ? 500 : 700, color: C.text, flex: 1 }}>{n.title}</Typography>
                  {!n.read && <StatusBadge label="NEW" color="#fff" bg={C.red} />}
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                  <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3, bgcolor: C.surface, px: 1, py: 0.2, borderRadius: '6px' }}>{n.caseId}</Typography>
                  <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{n.date}</Typography>
                  <StatusBadge label={n.type} color={sevColor(n.severity)} bg={sevBg(n.severity)} />
                </Box>
              </Box>
              {/* View */}
              <Box sx={{ color: C.p2, flexShrink: 0 }}><ViewIcon sx={{ fontSize: 20 }} /></Box>
            </Box>
          ))
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <NotifIcon sx={{ fontSize: 52, color: C.textD, mb: 2 }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', color: C.text3, fontWeight: 600 }}>No notices found</Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.textD, mt: 0.5 }}>
              {searchQuery || activeTab !== 0 ? 'Try adjusting your search or filter' : 'Court notices and orders will appear here'}
            </Typography>
          </Box>
        )}
      </GlassCard>

      {/* ─── Notice Detail Overlay ─── */}
      {selectedNotice && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setSelectedNotice(null)}>
          <GlassCard sx={{ width: 580, maxHeight: '85vh', overflow: 'auto', p: 0, animation: 'jScaleIn 0.3s ease both' }} hover={false}
            onClick={(e) => e.stopPropagation()}>

            {/* Header */}
            <Box sx={{ p: 3, background: `linear-gradient(135deg, ${sevColor(selectedNotice.severity)}, ${sevColor(selectedNotice.severity)}cc)`, position: 'relative' }}>
              <Box sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.2)' }} />
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Box sx={{ color: '#fff', mt: 0.3 }}>{getIcon(selectedNotice.type)}</Box>
                    <Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 700, color: '#fff', mb: 0.8 }}>{selectedNotice.title}</Typography>
                      <Box sx={{ fontFamily: MONO, fontSize: '0.72rem', color: '#fff', bgcolor: 'rgba(255,255,255,0.2)', display: 'inline-block', px: 1.5, py: 0.3, borderRadius: '8px' }}>
                        Case: {selectedNotice.caseId}
                      </Box>
                    </Box>
                  </Box>
                  <Box onClick={() => setSelectedNotice(null)} sx={{ color: '#fff', cursor: 'pointer', '&:hover': { opacity: 0.7 } }}><CloseIcon /></Box>
                </Box>
              </Box>
            </Box>

            {/* Body */}
            <Box sx={{ p: 3 }}>
              {/* Metadata */}
              <Box sx={{ display: 'flex', gap: 1.5, mb: 3, flexWrap: 'wrap', alignItems: 'center' }}>
                <StatusBadge label={selectedNotice.type} color={sevColor(selectedNotice.severity)} bg={sevBg(selectedNotice.severity)} />
                <StatusBadge label={selectedNotice.read ? 'Read' : 'Unread'} color={C.text2} bg={C.surface} />
                <Typography sx={{ fontFamily: MONO, fontSize: '0.72rem', color: C.text3, ml: 'auto' }}>Received: {selectedNotice.date}</Typography>
              </Box>

              <Box sx={{ borderTop: `1px solid ${C.glassB}`, mb: 3 }} />

              {/* Content */}
              <GlassCard sx={{ p: 3 }} hover={false}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', color: C.text, lineHeight: 1.8, whiteSpace: 'pre-line' }}>{selectedNotice.body}</Typography>
              </GlassCard>

              {selectedNotice.type === 'Judgment' && (
                <GlassCard sx={{ p: 2, mt: 2, bgcolor: `${C.emerald}08`, borderColor: `${C.emerald}25` }} hover={false}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckIcon sx={{ fontSize: 18, color: C.emerald }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.emerald }}>Official court order is available for download</Typography>
                  </Box>
                </GlassCard>
              )}

              {/* Footer */}
              <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
                <Box onClick={() => alert(`Downloading order for case: ${selectedNotice.caseId}`)}
                  sx={{ px: 3, py: 1.2, borderRadius: '12px', border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { borderColor: C.p2, bgcolor: C.surfaceH } }}>
                  <DownloadIcon sx={{ fontSize: 18 }} /> Download Order (PDF)
                </Box>
                <Box onClick={() => setSelectedNotice(null)}
                  sx={{ px: 4, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 6px 20px ${C.p1}40` } }}>
                  Close
                </Box>
              </Box>
            </Box>
          </GlassCard>
        </Box>
      )}
    </PageWrapper>
  );
}
