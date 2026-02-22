import { useState } from 'react'
import {
  Box, Typography, Paper, TextField, Button, Select, MenuItem,
  FormControl, InputLabel, Grid, Divider, List, ListItem, ListItemText,
  Card, CardContent
} from '@mui/material'
import {
  Description as TemplateIcon,
  Psychology as AIIcon,
  Save as SaveIcon,
  Verified as SignIcon,
  History as HistoryIcon
} from '@mui/icons-material'

// Mock Data
const mockJudgmentData = {
  caseId: "C-2025-892",
  courtName: "HIGH COURT OF KERALA AT ERNAKULAM",
  petitioner: "Rahul Menon",
  respondent: "State of Kerala",
  judgeName: "Justice A. K. Jayasankaran Nambiar",
  caseType: "Bail Application",
  caseSummary: "The petitioner requests bail on medical grounds. The petitioner is suffering from chronic kidney disease and requires regular dialysis. The prosecution has filed charges under Section 420 IPC for alleged financial fraud. The petitioner has no prior criminal record and has cooperated with the investigation. Medical reports submitted confirm the severity of the health condition.",
  history: [
    { date: "2025-12-05", action: "Hearing Concluded. Judgment Reserved." },
    { date: "2025-11-28", action: "Arguments heard from both parties." },
    { date: "2025-11-15", action: "Medical reports submitted by petitioner." },
    { date: "2025-11-01", action: "First hearing. Bail application filed." }
  ]
}

// Legal Templates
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
Judge`
}

export default function WriteJudgment() {
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [judgmentText, setJudgmentText] = useState('')

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template)
    setJudgmentText(templates[template])
  }

  const handleAIAssist = () => {
    const aiGeneratedText = `CASE SUMMARY (AI Generated):

${mockJudgmentData.caseSummary}

RECOMMENDATION:
Based on the medical grounds presented and the petitioner's cooperation with the investigation, the Court may consider granting bail with appropriate conditions to ensure the petitioner's appearance during trial while addressing humanitarian concerns.

---
[Continue writing your judgment below]

`
    setJudgmentText(aiGeneratedText + judgmentText)
  }

  const handleSaveDraft = () => {
    alert('Draft saved successfully!')
    console.log('Saving draft:', judgmentText)
  }

  const handleSignAndPublish = () => {
    if (!judgmentText.trim()) {
      alert('Please write the judgment before publishing.')
      return
    }
    alert('Judgment signed and published successfully!')
    console.log('Publishing judgment:', judgmentText)
  }

  return (
    <Box>
      {/* Header - Formal Legal Banner */}
      <Paper 
        elevation={3} 
        sx={{ 
          p: 3, 
          mb: 3, 
          bgcolor: 'error.main', 
          color: 'white',
          textAlign: 'center',
          borderBottom: '4px solid',
          borderColor: 'error.dark'
        }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          {mockJudgmentData.courtName}
        </Typography>
        <Divider sx={{ my: 2, bgcolor: 'white', opacity: 0.3 }} />
        <Typography variant="h6" sx={{ mb: 1 }}>
          {mockJudgmentData.caseType} - Case No: {mockJudgmentData.caseId}
        </Typography>
        <Typography variant="body1" fontWeight="bold">
          {mockJudgmentData.petitioner} vs {mockJudgmentData.respondent}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
          Presiding: {mockJudgmentData.judgeName}
        </Typography>
      </Paper>

      {/* Main Layout */}
      <Grid container spacing={3}>
        {/* Left Sidebar - Tools */}
        <Grid item xs={12} md={3}>
          <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <TemplateIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6" fontWeight="bold">
                Templates
              </Typography>
            </Box>
            <FormControl fullWidth size="small">
              <InputLabel>Select Template</InputLabel>
              <Select
                value={selectedTemplate}
                label="Select Template"
                onChange={(e) => handleTemplateSelect(e.target.value)}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value="grantBail">Grant Bail</MenuItem>
                <MenuItem value="rejectBail">Reject Bail</MenuItem>
                <MenuItem value="finalVerdict">Final Verdict</MenuItem>
              </Select>
            </FormControl>
          </Paper>

          <Paper elevation={2} sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <AIIcon sx={{ mr: 1, color: 'secondary.main' }} />
              <Typography variant="h6" fontWeight="bold">
                AI Assist
              </Typography>
            </Box>
            <Button
              variant="contained"
              color="secondary"
              fullWidth
              startIcon={<AIIcon />}
              onClick={handleAIAssist}
            >
              Generate Summary
            </Button>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
              Insert AI-generated case summary into editor
            </Typography>
          </Paper>
        </Grid>

        {/* Main Editor */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Judgment Editor
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            <TextField
              fullWidth
              multiline
              rows={24}
              value={judgmentText}
              onChange={(e) => setJudgmentText(e.target.value)}
              placeholder="Type your judgment here or select a template from the left sidebar..."
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  fontFamily: 'monospace',
                  fontSize: '0.95rem',
                  lineHeight: 1.6
                }
              }}
            />

            {/* Footer Actions */}
            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button
                variant="outlined"
                color="inherit"
                size="large"
                startIcon={<SaveIcon />}
                onClick={handleSaveDraft}
                sx={{ flex: 1 }}
              >
                Save Draft
              </Button>
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<SignIcon />}
                onClick={handleSignAndPublish}
                sx={{ flex: 1 }}
              >
                Sign & Publish
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right Sidebar - History */}
        <Grid item xs={12} md={3}>
          <Paper elevation={2} sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <HistoryIcon sx={{ mr: 1, color: 'info.main' }} />
              <Typography variant="h6" fontWeight="bold">
                Case History
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            
            <List dense>
              {mockJudgmentData.history.map((item, index) => (
                <ListItem 
                  key={index}
                  sx={{ 
                    flexDirection: 'column', 
                    alignItems: 'flex-start',
                    mb: 2,
                    p: 1.5,
                    bgcolor: 'grey.50',
                    borderRadius: 1,
                    borderLeft: '3px solid',
                    borderColor: 'info.main'
                  }}
                >
                  <Typography variant="caption" color="primary" fontWeight="bold">
                    {new Date(item.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    {item.action}
                  </Typography>
                </ListItem>
              ))}
            </List>

            {/* Case Summary Card */}
            <Card sx={{ mt: 3, bgcolor: 'info.light' }}>
              <CardContent>
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  Case Summary
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {mockJudgmentData.caseSummary}
                </Typography>
              </CardContent>
            </Card>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
