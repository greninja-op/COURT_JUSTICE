import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box, Typography, Paper, Stepper, Step, StepLabel, Button,
  TextField, FormControl, InputLabel, Select, MenuItem, Grid,
  RadioGroup, FormControlLabel, Radio, FormLabel, Alert, Dialog,
  DialogTitle, DialogContent, DialogActions, Container
} from '@mui/material'
import {
  ArrowBack as BackIcon,
  ArrowForward as NextIcon,
  Send as SubmitIcon,
  Upload as UploadIcon,
  CheckCircle as SuccessIcon
} from '@mui/icons-material'

// Mock Data
const clientList = ['Amit Kumar', 'Green Earth NGO', 'Priya Raj']
const caseTypes = ['Writ Petition', 'Bail Application', 'Civil Suit']

const steps = ['Case Details', 'Petition Text', 'Upload Evidence']

export default function FileNewCase() {
  const navigate = useNavigate()
  const [activeStep, setActiveStep] = useState(0)
  const [successDialog, setSuccessDialog] = useState(false)
  const [diaryNumber, setDiaryNumber] = useState('')
  
  // Step 1 - Case Details
  const [client, setClient] = useState('')
  const [respondent, setRespondent] = useState('')
  const [caseType, setCaseType] = useState('')
  const [urgency, setUrgency] = useState('Normal')
  
  // Step 2 - Petition Text
  const [petitionText, setPetitionText] = useState('')
  
  // Step 3 - Uploads
  const [vakalathnama, setVakalathnama] = useState(null)
  const [evidence, setEvidence] = useState(null)

  const handleNext = () => {
    if (activeStep === 0) {
      if (!client || !respondent || !caseType) {
        alert('Please fill in all required fields')
        return
      }
    }
    
    if (activeStep === 1) {
      if (!petitionText.trim()) {
        alert('Please paste your petition content')
        return
      }
    }
    
    setActiveStep((prevStep) => prevStep + 1)
  }

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1)
  }

  const handleSubmit = () => {
    if (!vakalathnama) {
      alert('Please upload the signed Vakalathnama (required)')
      return
    }

    const generatedDiaryNumber = `2026/${String(Math.floor(Math.random() * 1000) + 1).padStart(3, '0')}`
    setDiaryNumber(generatedDiaryNumber)
    setSuccessDialog(true)
  }

  const handleCloseSuccess = () => {
    setSuccessDialog(false)
    navigate('/lawyer')
  }

  const handleFileChange = (setter) => (event) => {
    const file = event.target.files[0]
    if (file) {
      setter(file)
    }
  }

  return (
    <Container maxWidth="xl" disableGutters>
      <Box sx={{ px: 2 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ color: 'warning.main', fontWeight: 600 }}>
            Digital Filing Counter
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Submit a new lawsuit to the High Court Registry
          </Typography>
        </Box>

        {/* Progress Stepper */}
        <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
          <Stepper activeStep={activeStep}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Paper>

        {/* Form Content */}
        <Paper elevation={3} sx={{ p: 4, minHeight: 500 }}>
          {/* Step 1: Case Details (The Metadata) */}
          {activeStep === 0 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 3, color: 'warning.main' }}>
                Step 1: Case Details
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Who is the Client?</InputLabel>
                    <Select
                      value={client}
                      label="Who is the Client?"
                      onChange={(e) => setClient(e.target.value)}
                    >
                      {clientList.map((name) => (
                        <MenuItem key={name} value={name}>
                          {name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    required
                    label="Who is the Respondent?"
                    placeholder="Enter respondent name"
                    value={respondent}
                    onChange={(e) => setRespondent(e.target.value)}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Case Type</InputLabel>
                    <Select
                      value={caseType}
                      label="Case Type"
                      onChange={(e) => setCaseType(e.target.value)}
                    >
                      {caseTypes.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl component="fieldset">
                    <FormLabel component="legend">Urgency Level</FormLabel>
                    <RadioGroup
                      row
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value)}
                    >
                      <FormControlLabel value="Normal" control={<Radio />} label="Normal" />
                      <FormControlLabel value="Urgent" control={<Radio />} label="Urgent" />
                    </RadioGroup>
                  </FormControl>
                </Grid>
              </Grid>

              <Alert severity="info" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  <strong>Note:</strong> Ensure all party details are accurate before proceeding to the next step.
                </Typography>
              </Alert>
            </Box>
          )}

          {/* Step 2: Petition Text (The Content) */}
          {activeStep === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 3, color: 'warning.main' }}>
                Step 2: Petition Text
              </Typography>

              <TextField
                fullWidth
                multiline
                rows={22}
                required
                label="Paste Petition Draft"
                placeholder="Copy and paste your petition content from MS Word here..."
                value={petitionText}
                onChange={(e) => setPetitionText(e.target.value)}
                sx={{ 
                  '& textarea': {
                    fontFamily: 'monospace',
                    fontSize: '0.9rem',
                    lineHeight: 1.6
                  }
                }}
              />

              <Alert severity="info" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  <strong>Tip:</strong> This text will be stored in the system so the Judge can search and review it later. Ensure it's complete and properly formatted.
                </Typography>
              </Alert>
            </Box>
          )}

          {/* Step 3: Upload Evidence (The Files) */}
          {activeStep === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom sx={{ mb: 3, color: 'warning.main' }}>
                Step 3: Upload Evidence
              </Typography>

              <Grid container spacing={3}>
                {/* Signed Vakalathnama */}
                <Grid item xs={12}>
                  <Paper variant="outlined" sx={{ p: 3, bgcolor: 'warning.50', borderColor: 'warning.main' }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      Signed Vakalathnama (Required) *
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
                      Upload the signed authorization document (PDF only)
                    </Typography>
                    <Button
                      variant="contained"
                      component="label"
                      startIcon={<UploadIcon />}
                      color="warning"
                    >
                      {vakalathnama ? `✓ ${vakalathnama.name}` : 'Choose PDF File'}
                      <input
                        type="file"
                        hidden
                        accept=".pdf"
                        onChange={handleFileChange(setVakalathnama)}
                      />
                    </Button>
                  </Paper>
                </Grid>

                {/* Affidavits & Evidence */}
                <Grid item xs={12}>
                  <Paper variant="outlined" sx={{ p: 3, bgcolor: 'grey.50' }}>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      Affidavits & Evidence (Optional)
                    </Typography>
                    <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 2 }}>
                      Upload supporting documents (PDF or Images)
                    </Typography>
                    <Button
                      variant="outlined"
                      component="label"
                      startIcon={<UploadIcon />}
                    >
                      {evidence ? `✓ ${evidence.name}` : 'Choose File'}
                      <input
                        type="file"
                        hidden
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleFileChange(setEvidence)}
                      />
                    </Button>
                  </Paper>
                </Grid>
              </Grid>

              <Alert severity="success" sx={{ mt: 3 }}>
                <Typography variant="body2">
                  <strong>Ready to Submit:</strong> Your filing will be sent to the Registry for verification. You'll receive a Diary Number upon successful submission.
                </Typography>
              </Alert>
            </Box>
          )}
        </Paper>

        {/* Navigation Footer */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            variant="outlined"
            startIcon={<BackIcon />}
            onClick={handleBack}
            disabled={activeStep === 0}
            size="large"
          >
            Back
          </Button>

          {activeStep < steps.length - 1 ? (
            <Button
              variant="contained"
              color="warning"
              endIcon={<NextIcon />}
              onClick={handleNext}
              size="large"
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              color="success"
              endIcon={<SubmitIcon />}
              onClick={handleSubmit}
              size="large"
              sx={{ fontWeight: 'bold', px: 4 }}
            >
              Submit Filing
            </Button>
          )}
        </Box>

        {/* Success Dialog */}
        <Dialog open={successDialog} onClose={handleCloseSuccess} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ textAlign: 'center', pt: 4 }}>
            <SuccessIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
            <Typography variant="h5" fontWeight="bold" color="success.main">
              Filing Successful!
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ textAlign: 'center', pb: 2 }}>
            <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
              Your Diary Number is:
            </Typography>
            <Paper elevation={3} sx={{ p: 2, bgcolor: 'success.light', display: 'inline-block', mt: 1 }}>
              <Typography variant="h4" fontWeight="bold" color="success.dark">
                {diaryNumber}
              </Typography>
            </Paper>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 3 }}>
              Sent to Registry for Verification
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              You will be notified once the case is admitted by the Judge
            </Typography>
          </DialogContent>
          <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
            <Button 
              variant="contained" 
              color="success" 
              onClick={handleCloseSuccess}
              size="large"
            >
              Return to Dashboard
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  )
}
