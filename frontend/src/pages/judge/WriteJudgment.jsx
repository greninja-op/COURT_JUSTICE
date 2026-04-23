import { useState } from 'react'
import {
  Box, Typography, Grid, TextField,
} from '@mui/material'
import {
  Description as TemplateIcon,
  Psychology as AIIcon,
  Save as SaveIcon,
  Verified as SignIcon,
  History as HistoryIcon,
  Summarize as SummaryIcon,
  TextSnippet as WordIcon,
  Gavel as GavelIcon,
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge } from './judgeTheme'

/* ── Mock Data ── */
const mockJudgmentData = {
  caseId: 'C-2025-892',
  courtName: 'HIGH COURT OF KERALA AT ERNAKULAM',
  petitioner: 'Rahul Menon',
  respondent: 'State of Kerala',
  judgeName: 'Justice A. K. Jayasankaran Nambiar',
  caseType: 'Bail Application',
  caseSummary: 'The petitioner requests bail on medical grounds. The petitioner is suffering from chronic kidney disease and requires regular dialysis. The prosecution has filed charges under Section 420 IPC for alleged financial fraud. The petitioner has no prior criminal record and has cooperated with the investigation. Medical reports submitted confirm the severity of the health condition.',
  history: [
    { date: '2025-12-05', action: 'Hearing Concluded. Judgment Reserved.' },
    { date: '2025-11-28', action: 'Arguments heard from both parties.' },
    { date: '2025-11-15', action: 'Medical reports submitted by petitioner.' },
    { date: '2025-11-01', action: 'First hearing. Bail application filed.' },
  ],
}

/* ── Legal Templates ── */
const templates = {
  grantBail: `IN THE HIGH COURT OF KERALA AT ERNAKULAM

BAIL APPLICATION NO. ${mockJudgmentData.caseId}

${mockJudgmentData.petitioner} ... Petitioner
Vs.
${mockJudgmentData.respondent} ... Respondent

ORDER

Having heard the learned counsel for the petitioner and the Public Prosecutor for the State, and having perused the records, this Court is of the considered opinion that the petitioner has made out a prima facie case for grant of bail.

The petitioner has no prior criminal record and has cooperated with the investigation. Considering the medical condition of the petitioner and the fact that the investigation is complete, this Court is inclined to grant bail subject to conditions.

ACCORDINGLY, the bail application is ALLOWED subject to the following conditions:

1. The petitioner shall execute a bond of Rs. 50,000/- with two sureties for the like amount.
2. The petitioner shall appear before the investigating officer as and when required.
3. The petitioner shall not leave the jurisdiction without prior permission of this Court.
4. The petitioner shall surrender passport, if any.

Ordered accordingly.

${mockJudgmentData.judgeName}
Judge`,

  rejectBail: `IN THE HIGH COURT OF KERALA AT ERNAKULAM

BAIL APPLICATION NO. ${mockJudgmentData.caseId}

${mockJudgmentData.petitioner} ... Petitioner
Vs.
${mockJudgmentData.respondent} ... Respondent

ORDER

Having heard the learned counsel for the petitioner and the Public Prosecutor for the State, and having carefully examined the records and circumstances of the case, this Court finds no merit in the bail application.

The nature and gravity of the offence alleged against the petitioner are serious. The investigation is still ongoing and there is reasonable apprehension that the petitioner, if released on bail, may tamper with evidence or influence witnesses.

Considering the facts and circumstances of the case, this Court is not inclined to grant bail at this stage.

ACCORDINGLY, the bail application is REJECTED.

The petitioner may approach this Court again if circumstances change.

Ordered accordingly.

${mockJudgmentData.judgeName}
Judge`,

  finalVerdict: `IN THE HIGH COURT OF KERALA AT ERNAKULAM

CRIMINAL APPEAL NO. ${mockJudgmentData.caseId}

${mockJudgmentData.petitioner} ... Appellant
Vs.
${mockJudgmentData.respondent} ... Respondent

JUDGMENT

This appeal arises out of the judgment and order dated [DATE] passed by the [LOWER COURT NAME] in [CASE NUMBER].

FACTS:
[Brief facts of the case]

CONTENTIONS:
The learned counsel for the appellant contended that...
The learned Public Prosecutor submitted that...

FINDINGS:
After careful consideration of the submissions made by both sides and perusal of the records, this Court finds that...

CONCLUSION:
In view of the above discussion and findings, this Court is of the considered opinion that...

ACCORDINGLY, this appeal is [ALLOWED/DISMISSED].

[Additional orders, if any]

Ordered accordingly.

${mockJudgmentData.judgeName}
Judge`,
}

export default function WriteJudgment() {
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [judgmentText, setJudgmentText] = useState('')

  const handleTemplateSelect = (t) => { setSelectedTemplate(t); setJudgmentText(templates[t]) }

  const handleAIAssist = () => {
    const ai = `CASE SUMMARY (AI Generated):\n\n${mockJudgmentData.caseSummary}\n\nRECOMMENDATION:\nBased on the medical grounds presented and the petitioner's cooperation with the investigation, the Court may consider granting bail with appropriate conditions to ensure the petitioner's appearance during trial while addressing humanitarian concerns.\n\n---\n[Continue writing your judgment below]\n\n`
    setJudgmentText(ai + judgmentText)
  }

  const handleSaveDraft = () => { alert('Draft saved successfully!') }
  const handleSignAndPublish = () => {
    if (!judgmentText.trim()) { alert('Please write the judgment before publishing.'); return }
    alert('Judgment signed and published successfully!')
  }

  /* shared glass input style */
  const gInput = {
    '& .MuiOutlinedInput-root': {
      fontFamily: MONO, color: C.text, bgcolor: C.surface, borderRadius: '14px', fontSize: '0.88rem', lineHeight: 1.7,
      '& fieldset': { borderColor: C.glassB },
      '&:hover fieldset': { borderColor: C.p2 + '60' },
      '&.Mui-focused fieldset': { borderColor: C.p2 },
    },
    '& .MuiInputLabel-root': { fontFamily: FF, color: C.text3, '&.Mui-focused': { color: C.p2 } },
  }

  const gSelect = {
    fontFamily: FF, color: C.text,
    bgcolor: C.glass, backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
    borderRadius: '14px',
    '& fieldset': { borderColor: C.glassB },
    '&:hover fieldset': { borderColor: `${C.p2}60` },
    '&.Mui-focused fieldset': { borderColor: C.p2, boxShadow: `0 0 12px ${C.p2}20` },
    '& .MuiSelect-icon': { color: C.p2, transition: 'transform 0.25s ease' },
    '&.Mui-focused .MuiSelect-icon': { color: C.p2 },
    '& .MuiSelect-select': { py: 1.2 },
  }

  const gMenuProps = {
    PaperProps: {
      sx: {
        bgcolor: C.bg2, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        border: `1px solid ${C.glassB}`, borderRadius: '14px', mt: 0.5,
        boxShadow: `0 12px 40px rgba(0,0,0,0.5), 0 0 30px ${C.p2}10`,
        '& .MuiMenuItem-root': {
          fontFamily: FF, fontSize: '0.84rem', color: C.text, borderRadius: '10px',
          mx: 0.8, my: 0.3, transition: 'all 0.2s',
          '&:hover': { bgcolor: C.violetBg, color: C.p2 },
          '&.Mui-selected': { bgcolor: `${C.p2}18`, color: C.p2, fontWeight: 600,
            '&:hover': { bgcolor: `${C.p2}25` },
          },
        },
      },
    },
  }

  /* word / line / char count */
  const wordCount = judgmentText.trim() ? judgmentText.trim().split(/\s+/).length : 0
  const lineCount = judgmentText ? judgmentText.split('\n').length : 0
  const charCount = judgmentText.length

  return (
    <Box>
      <SectionHeader label="Judicial Authoring" title="Write Judgment" />

      {/* Formal Legal Banner */}
      <GlassCard delay={0} sx={{ p: 3, mb: 3, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: G.primary }} />
        <Typography sx={{ fontFamily: FF, fontSize: '1.1rem', fontWeight: 800, color: C.text, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          {mockJudgmentData.courtName}
        </Typography>
        <Box sx={{ height: 1, bgcolor: C.glassB, my: 1.5, mx: 'auto', maxWidth: 500 }} />
        <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 600, color: C.text2, mb: 0.5 }}>
          {mockJudgmentData.caseType} — Case No: <Box component="span" sx={{ fontFamily: MONO, color: C.cyan }}>{mockJudgmentData.caseId}</Box>
        </Typography>
        <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text }}>
          {mockJudgmentData.petitioner} vs {mockJudgmentData.respondent}
        </Typography>
        <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text3, mt: 0.8 }}>
          Presiding: {mockJudgmentData.judgeName}
        </Typography>
      </GlassCard>

      {/* ── Tool Cards Row ── */}
      <Grid container spacing={2} sx={{ mb: 2.5 }}>
        {/* Templates */}
        <Grid item xs={12} sm={6} md={3}>
          <GlassCard delay={0.05} sx={{ p: 2.5, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <TemplateIcon sx={{ fontSize: 18, color: C.p2 }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text }}>Templates</Typography>
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { key: 'grantBail',    label: 'Grant Bail',    icon: '✅' },
                { key: 'rejectBail',   label: 'Reject Bail',   icon: '❌' },
                { key: 'finalVerdict', label: 'Final Verdict',  icon: '⚖️' },
              ].map(t => (
                <Box
                  key={t.key}
                  onClick={() => handleTemplateSelect(t.key)}
                  sx={{
                    py: 1, px: 1.5, borderRadius: '10px', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', gap: 1,
                    border: `1px solid ${selectedTemplate === t.key ? C.p2 : C.glassB}`,
                    bgcolor: selectedTemplate === t.key ? `${C.p2}15` : 'transparent',
                    transition: 'all 0.2s',
                    '&:hover': { bgcolor: C.violetBg, borderColor: `${C.p2}60` },
                  }}
                >
                  <Typography sx={{ fontSize: '0.78rem', lineHeight: 1 }}>{t.icon}</Typography>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: selectedTemplate === t.key ? 700 : 500, color: selectedTemplate === t.key ? C.p2 : C.text2 }}>
                    {t.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </GlassCard>
        </Grid>

        {/* AI Assist */}
        <Grid item xs={12} sm={6} md={3}>
          <GlassCard delay={0.08} sx={{ p: 2.5, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <AIIcon sx={{ fontSize: 18, color: C.pink }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text }}>AI Assist</Typography>
            </Box>
            <Box
              onClick={handleAIAssist}
              sx={{
                py: 1.2, borderRadius: '12px', textAlign: 'center', cursor: 'pointer',
                background: G.warm, fontFamily: FF, fontSize: '0.8rem', fontWeight: 700, color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8,
                transition: 'all 0.2s',
                '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 4px 20px ${C.pink}40` },
              }}
            >
              <AIIcon sx={{ fontSize: 16 }} /> Generate Summary
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3, mt: 1 }}>
              Insert AI-generated case summary into editor
            </Typography>
          </GlassCard>
        </Grid>

        {/* Case Summary */}
        <Grid item xs={12} sm={6} md={3}>
          <GlassCard delay={0.1} sx={{ p: 2.5, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <SummaryIcon sx={{ fontSize: 18, color: C.amber }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text }}>Case Brief</Typography>
            </Box>
            <Typography sx={{ fontFamily: FF, fontSize: '0.73rem', color: C.text2, lineHeight: 1.7, display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {mockJudgmentData.caseSummary}
            </Typography>
          </GlassCard>
        </Grid>

        {/* Case History */}
        <Grid item xs={12} sm={6} md={3}>
          <GlassCard delay={0.12} sx={{ p: 2.5, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <HistoryIcon sx={{ fontSize: 18, color: C.cyan }} />
              <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', fontWeight: 700, color: C.text }}>Case History</Typography>
            </Box>
            {mockJudgmentData.history.map((h, i) => (
              <Box key={i} sx={{ mb: 1.2, pl: 1.5, borderLeft: `2px solid ${i === 0 ? C.p2 : C.glassB}` }}>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.65rem', color: C.cyan, mb: 0.2 }}>
                  {new Date(h.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', color: C.text2, lineHeight: 1.4 }}>{h.action}</Typography>
              </Box>
            ))}
          </GlassCard>
        </Grid>
      </Grid>

      {/* ── Full-width Editor ── */}
      <GlassCard delay={0.15} sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <GavelIcon sx={{ fontSize: 18, color: C.p2 }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.88rem', fontWeight: 700, color: C.text }}>Judgment Editor</Typography>
          </Box>
          {/* Live stats */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            {[
              { label: 'Words', val: wordCount },
              { label: 'Lines', val: lineCount },
              { label: 'Chars', val: charCount },
            ].map(s => (
              <Box key={s.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.7rem', color: C.p2, fontWeight: 700 }}>{s.val}</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.65rem', color: C.text3 }}>{s.label}</Typography>
              </Box>
            ))}
          </Box>
        </Box>
        <Box sx={{ height: 1, bgcolor: C.glassB, mb: 2 }} />

        <TextField
          fullWidth
          multiline
          minRows={6}
          value={judgmentText}
          onChange={(e) => setJudgmentText(e.target.value)}
          placeholder="Type your judgment here or select a template from the toolbar above…"
          sx={{
            ...gInput,
            '& .MuiOutlinedInput-root': {
              ...gInput['& .MuiOutlinedInput-root'],
              transition: 'min-height 0.3s ease',
            },
            '& textarea': {
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            },
          }}
        />

        {/* Footer actions */}
        <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
          <Box
            onClick={handleSaveDraft}
            sx={{
              flex: 1, py: 1.3, borderRadius: '14px', textAlign: 'center', cursor: 'pointer',
              border: `1px solid ${C.glassB}`, fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text2,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8,
              transition: 'all 0.2s', '&:hover': { bgcolor: C.surfaceH, borderColor: C.p2 + '40' },
            }}
          >
            <SaveIcon sx={{ fontSize: 16 }} /> Save Draft
          </Box>
          <Box
            onClick={handleSignAndPublish}
            sx={{
              flex: 1, py: 1.3, borderRadius: '14px', textAlign: 'center', cursor: 'pointer',
              background: G.primary, fontFamily: FF, fontSize: '0.82rem', fontWeight: 700, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8,
              transition: 'all 0.2s',
              '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 6px 24px ${C.p2}40` },
            }}
          >
            <SignIcon sx={{ fontSize: 16 }} /> Sign & Publish
          </Box>
        </Box>
      </GlassCard>
    </Box>
  )
}
