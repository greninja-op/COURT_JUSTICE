import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Typography, Grid, TextField, MenuItem, RadioGroup,
  FormControlLabel, Radio
} from '@mui/material'
import {
  ArrowBack, ArrowForward, Send, Upload, CheckCircle
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader } from './lawyerTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

const clientList = ['Amit Kumar', 'Green Earth NGO', 'Priya Raj']
const caseTypes = ['Writ Petition', 'Bail Application', 'Civil Suit']
const steps = ['Case Details', 'Petition Text', 'Upload Evidence']

export default function FileNewCase() {
  const navigate = useNavigate()
  const [activeStep, setActiveStep] = useState(0)
  const [successDialog, setSuccessDialog] = useState(false)
  const [diaryNumber, setDiaryNumber] = useState('')
  const [client, setClient] = useState('')
  const [respondent, setRespondent] = useState('')
  const [caseType, setCaseType] = useState('')
  const [urgency, setUrgency] = useState('Normal')
  const [petitionText, setPetitionText] = useState('')
  const [vakalathnama, setVakalathnama] = useState(null)
  const [evidence, setEvidence] = useState(null)

  const handleNext = () => {
    if (activeStep === 0 && (!client || !respondent || !caseType)) return
    if (activeStep === 1 && !petitionText.trim()) return
    setActiveStep(s => s + 1)
  }
  const handleBack = () => setActiveStep(s => s - 1)
  const handleSubmit = () => {
    if (!vakalathnama) return
    setDiaryNumber(`2026/${String(Math.floor(Math.random() * 1000) + 1).padStart(3, '0')}`)
    setSuccessDialog(true)
  }
  const handleFileChange = (setter) => (e) => { if (e.target.files[0]) setter(e.target.files[0]) }

  return (
    <Box>
      <SectionHeader label="Digital Filing Counter" title="File New Case" />

      {/* Stepper */}
      <GlassCard sx={{ px: 3, py: 2, mb: 2.5 }} delay={0.1} hover={false}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {steps.map((label, i) => (
            <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
              <Box sx={{
                width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                background: i <= activeStep ? G.primary : C.surface,
                border: i <= activeStep ? 'none' : `1px solid ${C.glassB}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.3s',
              }}>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', fontWeight: 700, color: i <= activeStep ? '#fff' : C.text3 }}>{i + 1}</Typography>
              </Box>
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: i === activeStep ? 700 : 500, color: i <= activeStep ? C.text : C.text3 }}>{label}</Typography>
              {i < steps.length - 1 && <Box sx={{ flex: 1, height: 1, bgcolor: i < activeStep ? C.p2 : C.glassB, mx: 1 }} />}
            </Box>
          ))}
        </Box>
      </GlassCard>

      {/* Form Content */}
      <GlassCard sx={{ p: 3, minHeight: 400 }} delay={0.2} hover={false}>
        {activeStep === 0 && (
          <Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.p2, mb: 2.5 }}>Step 1: Case Details</Typography>
            <Grid container spacing={2.5}>
              <Grid item xs={12} md={6}>
                <TextField select fullWidth label="Who is the Client?" value={client} onChange={e => setClient(e.target.value)} sx={inputSx}>
                  {clientList.map(n => <MenuItem key={n} value={n} sx={{ fontFamily: FF, fontSize: '0.82rem' }}>{n}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField fullWidth label="Who is the Respondent?" value={respondent} onChange={e => setRespondent(e.target.value)} sx={inputSx} />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField select fullWidth label="Case Type" value={caseType} onChange={e => setCaseType(e.target.value)} sx={inputSx}>
                  {caseTypes.map(t => <MenuItem key={t} value={t} sx={{ fontFamily: FF, fontSize: '0.82rem' }}>{t}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: C.text3, mb: 1 }}>Urgency Level</Typography>
                <RadioGroup row value={urgency} onChange={e => setUrgency(e.target.value)}>
                  {['Normal', 'Urgent'].map(u => (
                    <FormControlLabel key={u} value={u} label={u}
                      control={<Radio size="small" sx={{ color: C.text3, '&.Mui-checked': { color: C.p2 } }} />}
                      sx={{ '& .MuiFormControlLabel-label': { fontFamily: FF, fontSize: '0.82rem', color: C.text } }}
                    />
                  ))}
                </RadioGroup>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2.5, p: 2, borderRadius: '12px', bgcolor: C.blueBg, border: `1px solid ${C.sky}20` }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.sky }}>
                <strong>Note:</strong> Ensure all party details are accurate before proceeding.
              </Typography>
            </Box>
          </Box>
        )}

        {activeStep === 1 && (
          <Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.p2, mb: 2.5 }}>Step 2: Petition Text</Typography>
            <TextField fullWidth multiline rows={18} label="Paste Petition Draft" value={petitionText}
              onChange={e => setPetitionText(e.target.value)}
              sx={{ ...inputSx, '& textarea': { fontFamily: MONO, fontSize: '0.82rem', lineHeight: 1.7, color: C.text } }}
            />
          </Box>
        )}

        {activeStep === 2 && (
          <Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.9rem', fontWeight: 700, color: C.p2, mb: 2.5 }}>Step 3: Upload Evidence</Typography>
            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <GlassCard sx={{ p: 2.5, border: `1px solid ${C.p2}25` }} hover={false}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text, mb: 0.5 }}>Signed Vakalathnama *</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mb: 1.5 }}>Upload signed authorization (PDF only)</Typography>
                  <Box component="label" sx={{
                    display: 'inline-flex', alignItems: 'center', gap: 0.8,
                    px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
                    background: G.primary, transition: 'all 0.25s',
                    '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 4px 15px ${C.p1}40` },
                  }}>
                    <Upload sx={{ fontSize: 16, color: '#fff' }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>
                      {vakalathnama ? `✓ ${vakalathnama.name}` : 'Choose PDF'}
                    </Typography>
                    <input type="file" hidden accept=".pdf" onChange={handleFileChange(setVakalathnama)} />
                  </Box>
                </GlassCard>
              </Grid>
              <Grid item xs={12}>
                <GlassCard sx={{ p: 2.5 }} hover={false}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text, mb: 0.5 }}>Affidavits & Evidence (Optional)</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mb: 1.5 }}>Upload supporting documents</Typography>
                  <Box component="label" sx={{
                    display: 'inline-flex', alignItems: 'center', gap: 0.8,
                    px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
                    bgcolor: C.surface, border: `1px solid ${C.glassB}`, transition: 'all 0.25s',
                    '&:hover': { bgcolor: C.surfaceH, borderColor: `${C.p2}30` },
                  }}>
                    <Upload sx={{ fontSize: 16, color: C.text3 }} />
                    <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: C.text2 }}>
                      {evidence ? `✓ ${evidence.name}` : 'Choose File'}
                    </Typography>
                    <input type="file" hidden accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileChange(setEvidence)} />
                  </Box>
                </GlassCard>
              </Grid>
            </Grid>
          </Box>
        )}
      </GlassCard>

      {/* Navigation */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2.5, animation: 'jFadeUp 0.5s ease both 0.3s' }}>
        <Box onClick={activeStep > 0 ? handleBack : undefined} sx={{
          px: 2.5, py: 1, borderRadius: '12px', cursor: activeStep > 0 ? 'pointer' : 'default',
          bgcolor: C.surface, border: `1px solid ${C.glassB}`, display: 'flex', alignItems: 'center', gap: 0.8,
          opacity: activeStep === 0 ? 0.4 : 1, transition: 'all 0.25s',
          '&:hover': activeStep > 0 ? { bgcolor: C.surfaceH } : {},
        }}>
          <ArrowBack sx={{ fontSize: 16, color: C.text3 }} />
          <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text2 }}>Back</Typography>
        </Box>
        {activeStep < steps.length - 1 ? (
          <Box onClick={handleNext} sx={{
            px: 2.5, py: 1, borderRadius: '12px', cursor: 'pointer',
            background: G.primary, display: 'flex', alignItems: 'center', gap: 0.8,
            transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 4px 15px ${C.p1}40` },
          }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: '#fff' }}>Next</Typography>
            <ArrowForward sx={{ fontSize: 16, color: '#fff' }} />
          </Box>
        ) : (
          <Box onClick={handleSubmit} sx={{
            px: 3, py: 1, borderRadius: '12px', cursor: 'pointer',
            background: `linear-gradient(135deg, ${C.green}, ${C.emerald})`, display: 'flex', alignItems: 'center', gap: 0.8,
            transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 4px 15px ${C.green}40` },
          }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 700, color: '#fff' }}>Submit Filing</Typography>
            <Send sx={{ fontSize: 16, color: '#fff' }} />
          </Box>
        )}
      </Box>

      {/* Success Overlay */}
      {successDialog && (
        <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.6)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <GlassCard sx={{ width: 400, p: 4, textAlign: 'center', animation: 'jScaleIn 0.3s ease both' }} hover={false}>
            <CheckCircle sx={{ fontSize: 64, color: C.green, mb: 2 }} />
            <Typography sx={{ fontFamily: FF, fontSize: '1.2rem', fontWeight: 700, color: C.green, mb: 1 }}>Filing Successful!</Typography>
            <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text3, mb: 2 }}>Your Diary Number is:</Typography>
            <Box sx={{ display: 'inline-block', px: 3, py: 1.5, borderRadius: '14px', bgcolor: C.greenBg, border: `1px solid ${C.green}30`, mb: 2 }}>
              <Typography sx={{ fontFamily: MONO, fontSize: '1.4rem', fontWeight: 700, color: C.green }}>{diaryNumber}</Typography>
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', color: C.text3, mb: 3 }}>Sent to Registry for Verification</Typography>
            <Box onClick={() => { setSuccessDialog(false); navigate('/lawyer') }} sx={{
              py: 1, borderRadius: '12px', cursor: 'pointer',
              background: `linear-gradient(135deg, ${C.green}, ${C.emerald})`,
              transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' },
            }}>
              <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>Return to Dashboard</Typography>
            </Box>
          </GlassCard>
        </Box>
      )}
    </Box>
  )
}
