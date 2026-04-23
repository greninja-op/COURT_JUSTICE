/* ═══ Petition Builder — Azure Glass Theme ═══ */
import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { Download as DownloadIcon, CheckCircle as CheckIcon } from '@mui/icons-material';
import api from '../../api/axios';
import { C, G, FF, MONO, GlassCard, PageWrapper, SectionHeader } from './civilianTheme';

const steps = ['Your Details', 'Respondent Details', 'Incident Description', 'Relief Sought'];

const inputSx = {
  fontFamily: FF, fontSize: '0.82rem', color: C.text,
  width: '100%', padding: '12px 16px',
  background: C.surface, border: `1px solid ${C.glassB}`,
  borderRadius: '12px', outline: 'none',
  transition: 'border-color 0.2s',
  '&:focus': { borderColor: C.p2 },
};
const labelSx = { fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 0.8, display: 'block' };

export default function PetitionBuilder() {
  const [activeStep, setActiveStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [generatedPdf, setGeneratedPdf] = useState(null);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    petitioner_name: '', petitioner_address: '',
    respondent_name: '', respondent_address: '',
    case_type: 'CIVIL', incident_description: '', relief_sought: '',
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleNext = () => setActiveStep(prev => prev + 1);
  const handleBack = () => setActiveStep(prev => prev - 1);

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.post('/ai/generate-petition', formData);
      setGeneratedPdf(response.data.pdf_base64);
      setActiveStep(steps.length);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate petition');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `data:application/pdf;base64,${generatedPdf}`;
    link.download = `petition_${Date.now()}.pdf`;
    link.click();
  };

  /* ─── Success Screen ─── */
  if (activeStep === steps.length) {
    return (
      <PageWrapper>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
          <GlassCard sx={{ maxWidth: 500, textAlign: 'center', p: 5 }} hover={false}>
            <Box sx={{ width: 80, height: 80, borderRadius: '50%', background: `${C.emerald}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', mx: 'auto', mb: 3 }}>
              <CheckIcon sx={{ fontSize: 44, color: C.emerald }} />
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '1.5rem', fontWeight: 700, color: C.text, mb: 1 }}>Petition Generated!</Typography>
            <GlassCard sx={{ p: 2, mb: 3, bgcolor: `${C.emerald}08`, borderColor: `${C.emerald}25` }} hover={false}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.emerald }}>
                Your legal petition has been generated using AI. Please review it carefully before filing.
              </Typography>
            </GlassCard>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Box onClick={handleDownload}
                sx={{ px: 4, py: 1.4, borderRadius: '14px', background: G.primary, fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 1, transition: 'all 0.2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 28px ${C.p1}40` } }}>
                <DownloadIcon sx={{ fontSize: 20 }} /> Download Petition PDF
              </Box>
              <Box onClick={() => { setActiveStep(0); setGeneratedPdf(null); }}
                sx={{ px: 3, py: 1.4, borderRadius: '14px', border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: C.text, cursor: 'pointer', transition: 'all 0.2s', '&:hover': { borderColor: C.p2, bgcolor: C.surfaceH } }}>
                Create Another
              </Box>
            </Box>
          </GlassCard>
        </Box>
      </PageWrapper>
    );
  }

  /* ─── Step Content ─── */
  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={labelSx}>Your Full Name *</Typography>
              <Box component="input" name="petitioner_name" value={formData.petitioner_name} onChange={handleChange} placeholder="Enter your full legal name" sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Your Address *</Typography>
              <Box component="textarea" name="petitioner_address" rows={4} value={formData.petitioner_address} onChange={handleChange} placeholder="Enter your complete address"
                sx={{ ...inputSx, resize: 'vertical', minHeight: 100 }} />
            </Box>
          </>
        );
      case 1:
        return (
          <>
            <Box sx={{ mb: 2.5 }}>
              <Typography sx={labelSx}>Respondent Name (Who you're filing against) *</Typography>
              <Box component="input" name="respondent_name" value={formData.respondent_name} onChange={handleChange} placeholder="Enter respondent's full name" sx={inputSx} />
            </Box>
            <Box>
              <Typography sx={labelSx}>Respondent Address *</Typography>
              <Box component="textarea" name="respondent_address" rows={4} value={formData.respondent_address} onChange={handleChange} placeholder="Enter respondent's complete address"
                sx={{ ...inputSx, resize: 'vertical', minHeight: 100 }} />
            </Box>
          </>
        );
      case 2:
        return (
          <>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, mb: 2 }}>
              Describe what happened in detail. Include dates, locations, and specific events.
            </Typography>
            <Box>
              <Typography sx={labelSx}>What Happened? *</Typography>
              <Box component="textarea" name="incident_description" rows={10} value={formData.incident_description} onChange={handleChange}
                placeholder="Example: On January 15, 2024, the respondent..."
                sx={{ ...inputSx, resize: 'vertical', minHeight: 200 }} />
            </Box>
          </>
        );
      case 3:
        return (
          <>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2, mb: 2 }}>
              What do you want the court to do? (e.g., compensation, injunction, custody)
            </Typography>
            <Box>
              <Typography sx={labelSx}>Relief Sought *</Typography>
              <Box component="textarea" name="relief_sought" rows={8} value={formData.relief_sought} onChange={handleChange}
                placeholder="Example: I request the court to order the respondent to pay compensation of..."
                sx={{ ...inputSx, resize: 'vertical', minHeight: 160 }} />
            </Box>
          </>
        );
      default: return null;
    }
  };

  return (
    <PageWrapper>
      <SectionHeader label="AI Powered" title="Petition Builder" />
      <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text2, mt: -2, mb: 3 }}>
        Answer simple questions and let AI generate a formal legal petition for you
      </Typography>

      <GlassCard sx={{ p: 4 }} hover={false} delay={0.1}>
        {/* ─── Stepper ─── */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 4, gap: 0 }}>
          {steps.map((label, i) => (
            <Box key={label} sx={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: i < activeStep ? G.primary : i === activeStep ? G.cool : C.surface,
                  border: `1px solid ${i <= activeStep ? 'transparent' : C.glassB}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: MONO, fontSize: '0.72rem', fontWeight: 700,
                  color: i <= activeStep ? '#fff' : C.text3,
                  transition: 'all 0.3s',
                }}>
                  {i < activeStep ? '✓' : i + 1}
                </Box>
                <Typography sx={{
                  fontFamily: FF, fontSize: '0.72rem', fontWeight: 600,
                  color: i <= activeStep ? C.text : C.text3,
                  display: { xs: 'none', md: 'block' },
                  whiteSpace: 'nowrap',
                }}>
                  {label}
                </Typography>
              </Box>
              {i < steps.length - 1 && (
                <Box sx={{
                  flex: 1, height: 2, mx: 1.5,
                  background: i < activeStep ? G.primary : C.glassB,
                  borderRadius: 1, transition: 'all 0.3s',
                }} />
              )}
            </Box>
          ))}
        </Box>

        {/* Error */}
        {error && (
          <GlassCard sx={{ p: 2, mb: 3, bgcolor: `${C.red}08`, borderColor: `${C.red}25` }} hover={false}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.red }}>{error}</Typography>
          </GlassCard>
        )}

        {/* Step Content */}
        {renderStep()}

        {/* Navigation */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Box onClick={activeStep > 0 ? handleBack : undefined}
            sx={{
              px: 3, py: 1.2, borderRadius: '12px',
              border: `1px solid ${C.glassB}`,
              fontFamily: FF, fontSize: '0.82rem', fontWeight: 600,
              color: activeStep === 0 ? C.textD : C.text,
              cursor: activeStep === 0 ? 'default' : 'pointer',
              opacity: activeStep === 0 ? 0.4 : 1,
              transition: 'all 0.2s',
              '&:hover': activeStep > 0 ? { borderColor: C.p2, bgcolor: C.surfaceH } : {},
            }}>
            Back
          </Box>
          {activeStep === steps.length - 1 ? (
            <Box onClick={!loading ? handleGenerate : undefined}
              sx={{
                px: 4, py: 1.2, borderRadius: '12px',
                background: loading ? C.glass : G.primary,
                fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: 1,
                '&:hover': loading ? {} : { transform: 'translateY(-1px)', boxShadow: `0 6px 20px ${C.p1}40` },
              }}>
              {loading ? (
                <>
                  <Box sx={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid rgba(255,255,255,0.3)`, borderTopColor: '#fff', animation: 'jPulse 0.8s linear infinite' }} />
                  Generating...
                </>
              ) : 'Generate Petition'}
            </Box>
          ) : (
            <Box onClick={handleNext}
              sx={{ px: 4, py: 1.2, borderRadius: '12px', background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff', cursor: 'pointer', transition: 'all 0.2s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 6px 20px ${C.p1}40` } }}>
              Next
            </Box>
          )}
        </Box>
      </GlassCard>

      {/* Info */}
      <GlassCard sx={{ p: 2, mt: 2, bgcolor: `${C.p2}06`, borderColor: `${C.p2}18` }} hover={false} delay={0.2}>
        <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', color: C.text2 }}>
          💡 The AI will format your answers into a professional legal petition following Indian court standards.
        </Typography>
      </GlassCard>
    </PageWrapper>
  );
}
