/* ═══ File New Case — Azure Glass Theme ═══ */
import { useState } from 'react';
import { Box, Typography, Select, MenuItem } from '@mui/material';
import {
  CheckCircle as CheckIcon,
  CloudUpload as UploadIcon,
  Description as DocIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader } from './civilianTheme';

const inputSx = {
  fontFamily: FF, fontSize: '0.82rem', color: C.text,
  width: '100%', padding: '12px 16px',
  background: C.surface, border: `1px solid ${C.glassB}`,
  borderRadius: '12px', outline: 'none',
  transition: 'border-color 0.2s',
  '&:focus': { borderColor: C.p2 },
};

const labelSx = { fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.8, display: 'block' };

export default function FileCase() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [filingRef, setFilingRef] = useState('');

  const [form, setForm] = useState({
    respondentName: '', respondentAddress: '', respondentPhone: '', relationship: 'Other',
    caseType: 'Civil Dispute', caseTitle: '', petitionFile: null, evidenceFile: null,
  });

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const setFile = (e, type) => { if (e.target.files?.[0]) setForm({ ...form, [type]: e.target.files[0].name }); };

  const handleSubmit = () => {
    if (!form.respondentName || !form.caseTitle || !form.petitionFile) {
      alert('Please fill in all required fields and upload the Main Petition.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setFilingRef(`CIV-2026-${Math.floor(Math.random() * 9000) + 1000}`);
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  /* ─── Success Overlay ─── */
  if (success) {
    return (
      <PageWrapper>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '70vh' }}>
          <GlassCard sx={{ maxWidth: 480, textAlign: 'center', p: 5 }} hover={false}>
            <Box sx={{ width: 80, height: 80, borderRadius: '50%', background: `${C.emerald}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
              <CheckIcon sx={{ fontSize: 44, color: C.emerald }} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '1.5rem', fontWeight: 700, color: C.text, mb: 1 }}>Case Filed Successfully!</Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text2, mb: 3 }}>Your petition has been submitted to the court registry.</Typography>
            <GlassCard sx={{ p: 2.5, mb: 3, bgcolor: `${C.emerald}08` }} hover={false}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3, textTransform: 'uppercase', letterSpacing: '0.12em' }}>Filing Reference Number</Typography>
              <Typography sx={{ fontFamily: MONO, fontSize: '1.4rem', fontWeight: 800, color: C.p2, mt: 0.5 }}>{filingRef}</Typography>
            </GlassCard>
            <GlassCard sx={{ p: 2, mb: 3, bgcolor: `${C.p2}08`, borderColor: `${C.p2}25` }} hover={false}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>
                You will receive a confirmation email shortly. The court will review your petition within 3-5 business days.
              </Typography>
            </GlassCard>
            <Box onClick={() => (window.location.href = '/civilian/my-cases')}
              sx={{ py: 1.4, px: 4, borderRadius: '14px', background: G.primary, fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: '#fff', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 28px ${C.p1}40` } }}>
              View My Cases
            </Box>
          </GlassCard>
        </Box>
      </PageWrapper>
    );
  }

  /* ─── Main Form ─── */
  const relationships = ['Family Member', 'Neighbor', 'Business Partner', 'Employer', 'Service Provider', 'Government Entity', 'Other'];
  const caseTypes = ['Civil Dispute', 'Property Dispute', 'Divorce', 'Motor Accident', 'Consumer Complaint', 'Criminal', 'Family', 'Labour'];

  return (
    <PageWrapper>
      <SectionHeader label="New Filing" title="File New Case" />

      {/* Identity Banner */}
      <GlassCard sx={{ px: 3, py: 1.8, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: `${C.p2}08`, borderColor: `${C.p2}20` }} hover={false} delay={0.1}>
        <PersonIcon sx={{ color: C.p2, fontSize: 20 }} />
        <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2 }}>
          You are filing this petition as: <Box component="span" sx={{ fontWeight: 700, color: C.text }}>Arun Kumar</Box> (ID: CIV-9988)
        </Typography>
      </GlassCard>

      {/* Two Column Grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>

        {/* Left — Respondent Details */}
        <GlassCard sx={{ p: 3.5 }} hover={false} delay={0.15}>
          <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.p2, mb: 0.5 }}>1. Respondent Details</Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3, mb: 3 }}>Information about the opposing party</Typography>

          <Box sx={{ mb: 2.5 }}>
            <Typography sx={labelSx}>Respondent Name *</Typography>
            <Box component="input" placeholder="Who are you filing against?" value={form.respondentName} onChange={set('respondentName')} sx={inputSx} />
          </Box>
          <Box sx={{ mb: 2.5 }}>
            <Typography sx={labelSx}>Respondent Address *</Typography>
            <Box component="textarea" rows={4} placeholder="Enter the respondent's complete address" value={form.respondentAddress} onChange={set('respondentAddress')}
              sx={{ ...inputSx, resize: 'vertical', minHeight: 100 }} />
          </Box>
          <Box sx={{ mb: 2.5 }}>
            <Typography sx={labelSx}>Phone Number (Optional)</Typography>
            <Box component="input" placeholder="Contact number if available" value={form.respondentPhone} onChange={set('respondentPhone')} sx={inputSx} />
          </Box>
          <Box>
            <Typography sx={labelSx}>Relationship</Typography>
            <Select value={form.relationship} onChange={set('relationship')} fullWidth size="small"
              sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text, bgcolor: C.surface, borderRadius: '12px',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: C.glassB },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: `${C.p2}50` },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: C.p2 },
                '& .MuiSelect-icon': { color: C.text3 },
              }}
              MenuProps={{ PaperProps: { sx: { bgcolor: C.bg2, border: `1px solid ${C.glassB}`, borderRadius: '12px',
                '& .MuiMenuItem-root': { fontFamily: FF, fontSize: '0.82rem', color: C.text, '&:hover': { bgcolor: C.surfaceH } },
              } } }}>
              {relationships.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
            </Select>
          </Box>
        </GlassCard>

        {/* Right — Case & Documents */}
        <GlassCard sx={{ p: 3.5 }} hover={false} delay={0.2}>
          <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.p2, mb: 0.5 }}>2. Case & Documents</Typography>
          <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3, mb: 3 }}>Case details and required documents</Typography>

          <Box sx={{ mb: 2.5 }}>
            <Typography sx={labelSx}>Case Category *</Typography>
            <Select value={form.caseType} onChange={set('caseType')} fullWidth size="small"
              sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text, bgcolor: C.surface, borderRadius: '12px',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: C.glassB },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: `${C.p2}50` },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: C.p2 },
                '& .MuiSelect-icon': { color: C.text3 },
              }}
              MenuProps={{ PaperProps: { sx: { bgcolor: C.bg2, border: `1px solid ${C.glassB}`, borderRadius: '12px',
                '& .MuiMenuItem-root': { fontFamily: FF, fontSize: '0.82rem', color: C.text, '&:hover': { bgcolor: C.surfaceH } },
              } } }}>
              {caseTypes.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
            </Select>
          </Box>
          <Box sx={{ mb: 3 }}>
            <Typography sx={labelSx}>Case Title *</Typography>
            <Box component="input" placeholder="e.g., Property dispute regarding ancestral land" value={form.caseTitle} onChange={set('caseTitle')} sx={inputSx} />
          </Box>

          {/* Petition Upload */}
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 0.5 }}>
              Main Petition (PDF) <Box component="span" sx={{ color: C.red }}>*</Box>
            </Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, mb: 1.2 }}>Upload your signed legal petition document</Typography>
            <Box component="label" htmlFor="petition-upload" sx={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
              p: 3, borderRadius: '14px', border: `2px dashed ${form.petitionFile ? C.emerald : C.p2}40`,
              bgcolor: `${form.petitionFile ? C.emerald : C.p2}06`, cursor: 'pointer',
              transition: 'all 0.2s', '&:hover': { borderColor: `${C.p2}80`, bgcolor: `${C.p2}10` },
            }}>
              <input accept="application/pdf" style={{ display: 'none' }} id="petition-upload" type="file" onChange={(e) => setFile(e, 'petitionFile')} />
              {form.petitionFile ? (
                <>
                  <CheckIcon sx={{ fontSize: 36, color: C.emerald }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.emerald }}>✓ {form.petitionFile}</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>Click to change file</Typography>
                </>
              ) : (
                <>
                  <UploadIcon sx={{ fontSize: 36, color: C.p2 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.p2 }}>Click to Upload Petition</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>PDF format only</Typography>
                </>
              )}
            </Box>
          </Box>

          {/* Evidence Upload */}
          <Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 600, color: C.text, mb: 0.5 }}>
              Supporting Evidence <Box component="span" sx={{ fontWeight: 400, color: C.text3 }}>(Optional)</Box>
            </Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, mb: 1.2 }}>Photos, documents, or other supporting materials</Typography>
            <Box component="label" htmlFor="evidence-upload" sx={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
              p: 2.5, borderRadius: '14px', border: `1px dashed ${C.glassB}`,
              bgcolor: C.surface, cursor: 'pointer',
              transition: 'all 0.2s', '&:hover': { borderColor: `${C.p2}50`, bgcolor: C.surfaceH },
            }}>
              <input accept="image/*,.pdf,.doc,.docx" style={{ display: 'none' }} id="evidence-upload" type="file" onChange={(e) => setFile(e, 'evidenceFile')} />
              {form.evidenceFile ? (
                <>
                  <DocIcon sx={{ fontSize: 32, color: C.p2 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.p2 }}>✓ {form.evidenceFile}</Typography>
                </>
              ) : (
                <>
                  <DocIcon sx={{ fontSize: 32, color: C.text3 }} />
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text2 }}>Click to Browse</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>Images, PDF, Word documents</Typography>
                </>
              )}
            </Box>
          </Box>
        </GlassCard>
      </Box>

      {/* Submit Button */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Box onClick={!loading && form.respondentName && form.caseTitle && form.petitionFile ? handleSubmit : undefined}
          sx={{
            py: 1.5, px: 6, borderRadius: '14px',
            background: (!form.respondentName || !form.caseTitle || !form.petitionFile || loading) ? C.glass : G.primary,
            fontFamily: FF, fontSize: '0.92rem', fontWeight: 700, color: '#fff',
            cursor: (!form.respondentName || !form.caseTitle || !form.petitionFile || loading) ? 'not-allowed' : 'pointer',
            opacity: (!form.respondentName || !form.caseTitle || !form.petitionFile || loading) ? 0.4 : 1,
            transition: 'all 0.2s', textAlign: 'center', minWidth: 280,
            '&:hover': (!form.respondentName || !form.caseTitle || !form.petitionFile || loading) ? {} : { transform: 'translateY(-2px)', boxShadow: `0 8px 28px ${C.p1}40` },
          }}>
          {loading ? 'Submitting...' : 'Submit Case Petition'}
        </Box>
      </Box>
    </PageWrapper>
  );
}
