/* ═══ Case Details — Azure Glass Theme ═══ */
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Skeleton } from '@mui/material';
import {
  Description as DocIcon,
  Event as EventIcon,
  Gavel as GavelIcon,
  ArrowBack as BackIcon,
  CheckCircle as CheckIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import api from '../../api/axios';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader, StatusBadge } from './civilianTheme';

export default function CaseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [caseData, setCase] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [hearings, setHearings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchCaseDetails(); }, [id]);

  const fetchCaseDetails = async () => {
    try {
      const [caseRes, timelineRes, docsRes, hearingsRes] = await Promise.all([
        api.get(`/cases/${id}`),
        api.get(`/cases/${id}/timeline`).catch(() => ({ data: { timeline: [] } })),
        api.get(`/cases/${id}/documents`).catch(() => ({ data: { documents: [] } })),
        api.get(`/cases/${id}/hearings`).catch(() => ({ data: { hearings: [] } })),
      ]);
      setCase(caseRes.data.case);
      setTimeline(timelineRes.data.timeline || []);
      setDocuments(docsRes.data.documents || []);
      setHearings(hearingsRes.data.hearings || []);
    } catch (error) {
      console.error('Error fetching case details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <PageWrapper>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {[1, 2, 3].map(i => <Skeleton key={i} variant="rounded" height={80} sx={{ bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '16px' }} />)}
        </Box>
      </PageWrapper>
    );
  }

  if (!caseData) {
    return (
      <PageWrapper>
        <Box sx={{ textAlign: 'center', py: 10 }}>
          <GavelIcon sx={{ fontSize: 60, color: C.textD, mb: 2 }} />
          <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', color: C.text3, fontWeight: 600 }}>Case not found</Typography>
          <Box onClick={() => navigate('/civilian/my-cases')}
            sx={{ mt: 3, display: 'inline-block', px: 4, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)' } }}>
            Back to Cases
          </Box>
        </Box>
      </PageWrapper>
    );
  }

  const fmt = (d) => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const statusC = caseData.status === 'ACTIVE' ? { c: C.emerald, bg: C.greenBg } : caseData.status === 'PENDING' ? { c: C.amber, bg: C.amberBg } : { c: C.text3, bg: C.surface };

  return (
    <PageWrapper>
      {/* Back */}
      <Box onClick={() => navigate('/civilian/my-cases')}
        sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, fontFamily: FF, fontSize: '0.82rem', color: C.text3, cursor: 'pointer', mb: 3, transition: 'color 0.2s', '&:hover': { color: C.p2 } }}>
        <BackIcon sx={{ fontSize: 18 }} /> Back to Cases
      </Box>

      {/* Case Header Card */}
      <GlassCard sx={{ p: 3.5, mb: 3, position: 'relative', overflow: 'hidden' }} hover={false} delay={0.1}>
        <Box sx={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: G.primary, opacity: 0.08 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            <Typography sx={{ fontFamily: MONO, fontSize: '1.2rem', fontWeight: 700, color: C.text, mb: 0.5 }}>{caseData.cnr_number}</Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text3 }}>Filed on {fmt(caseData.filing_date)}</Typography>
          </Box>
          <StatusBadge label={caseData.status} color={statusC.c} bg={statusC.bg} />
        </Box>

        <Box sx={{ borderTop: `1px solid ${C.glassB}`, pt: 2, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          {[
            { label: 'Petitioner', value: caseData.petitioner_name },
            { label: 'Respondent', value: caseData.respondent_name },
            { label: 'Case Type', value: caseData.case_type || 'CIVIL' },
            { label: 'Outcome', value: caseData.outcome || 'Pending' },
          ].map((item, i) => (
            <Box key={i}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.1em', mb: 0.3 }}>{item.label}</Typography>
              <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: C.text }}>{item.value}</Typography>
            </Box>
          ))}
        </Box>
      </GlassCard>

      {/* Two Column Grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>

        {/* Timeline */}
        <Box>
          <SectionHeader label="History" title="Case Timeline" delay={0.2} />
          <GlassCard sx={{ p: 3 }} hover={false} delay={0.25}>
            {timeline.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <GavelIcon sx={{ fontSize: 40, color: C.textD, mb: 1 }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3 }}>No timeline events yet</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {timeline.map((event, index) => (
                  <GlassCard key={index} sx={{ p: 2.5 }} delay={0.3 + index * 0.05}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                      <CheckIcon sx={{ color: C.p2, fontSize: 18 }} />
                      <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text }}>{event.title}</Typography>
                    </Box>
                    <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, mb: 1 }}>{event.description}</Typography>
                    <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{fmt(event.date)}</Typography>
                  </GlassCard>
                ))}
              </Box>
            )}
          </GlassCard>
        </Box>

        {/* Documents & Hearings */}
        <Box>
          {/* Documents */}
          <SectionHeader label="Files" title="Documents" delay={0.2} />
          <GlassCard sx={{ p: 3, mb: 3 }} hover={false} delay={0.25}>
            {documents.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <DocIcon sx={{ fontSize: 40, color: C.textD, mb: 1 }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3 }}>No documents uploaded yet</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {documents.map((doc, index) => (
                  <Box key={index} sx={{
                    display: 'flex', alignItems: 'center', gap: 2, px: 2, py: 1.5,
                    borderRadius: '12px', bgcolor: C.surface, border: `1px solid ${C.glassB}`,
                    transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}30` },
                  }}>
                    <DocIcon sx={{ color: C.p2, fontSize: 20 }} />
                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{doc.file_name}</Typography>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>Uploaded on {fmt(doc.uploaded_at)}</Typography>
                    </Box>
                    <Box sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.p2, cursor: 'pointer', '&:hover': { color: C.sky } }}>
                      <DownloadIcon sx={{ fontSize: 18 }} />
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </GlassCard>

          {/* Hearings */}
          <SectionHeader label="Schedule" title="Hearing Schedule" delay={0.3} />
          <GlassCard sx={{ p: 3 }} hover={false} delay={0.35}>
            {hearings.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <EventIcon sx={{ fontSize: 40, color: C.textD, mb: 1 }} />
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3 }}>No hearings scheduled yet</Typography>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {hearings.map((hearing, index) => (
                  <Box key={index} sx={{
                    display: 'flex', alignItems: 'center', gap: 2, px: 2, py: 1.5,
                    borderRadius: '12px', bgcolor: C.surface, border: `1px solid ${C.glassB}`,
                    transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH },
                  }}>
                    <EventIcon sx={{ color: C.amber, fontSize: 20 }} />
                    <Box>
                      <Typography sx={{ fontFamily: MONO, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>
                        {fmt(hearing.hearing_date)}
                      </Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3 }}>{hearing.notes || 'No notes'}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </GlassCard>
        </Box>
      </Box>
    </PageWrapper>
  );
}
