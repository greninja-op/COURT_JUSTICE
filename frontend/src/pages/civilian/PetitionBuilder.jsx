import { useState } from 'react'
import {
  Box, Typography, Paper, Stepper, Step, StepLabel,
  TextField, Button, Grid, CircularProgress, Alert
} from '@mui/material'
import { Download as DownloadIcon } from '@mui/icons-material'
import api from '../../api/axios'

const steps = ['Your Details', 'Respondent Details', 'Incident Description', 'Relief Sought']

export default function PetitionBuilder() {
  const [activeStep, setActiveStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [generatedPdf, setGeneratedPdf] = useState(null)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    petitioner_name: '',
    petitioner_address: '',
    respondent_name: '',
    respondent_address: '',
    case_type: 'CIVIL',
    incident_description: '',
    relief_sought: ''
  })

  const handleNext = () => {
    setActiveStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setActiveStep((prev) => prev - 1)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleGenerate = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await api.post('/ai/generate-petition', formData)
      
      setGeneratedPdf(response.data.pdf_base64)
      setActiveStep(steps.length)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to generate petition')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    const linkSource = `data:application/pdf;base64,${generatedPdf}`
    const downloadLink = document.createElement('a')
    downloadLink.href = linkSource
    downloadLink.download = `petition_${Date.now()}.pdf`
    downloadLink.click()
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Your Full Name"
                name="petitioner_name"
                value={formData.petitioner_name}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Your Address"
                name="petitioner_address"
                value={formData.petitioner_address}
                onChange={handleChange}
                multiline
                rows={3}
                required
              />
            </Grid>
          </Grid>
        )
      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Respondent Name (Who you're filing against)"
                name="respondent_name"
                value={formData.respondent_name}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Respondent Address"
                name="respondent_address"
                value={formData.respondent_address}
                onChange={handleChange}
                multiline
                rows={3}
                required
              />
            </Grid>
          </Grid>
        )
      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Describe what happened in detail. Include dates, locations, and specific events.
              </Typography>
              <TextField
                fullWidth
                label="What Happened?"
                name="incident_description"
                value={formData.incident_description}
                onChange={handleChange}
                multiline
                rows={8}
                placeholder="Example: On January 15, 2024, the respondent..."
                required
              />
            </Grid>
          </Grid>
        )
      case 3:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                What do you want the court to do? (e.g., compensation, injunction, custody)
              </Typography>
              <TextField
                fullWidth
                label="Relief Sought"
                name="relief_sought"
                value={formData.relief_sought}
                onChange={handleChange}
                multiline
                rows={6}
                placeholder="Example: I request the court to order the respondent to pay compensation of..."
                required
              />
            </Grid>
          </Grid>
        )
      default:
        return null
    }
  }

  if (activeStep === steps.length) {
    return (
      <Box>
        <Typography variant="h4" gutterBottom>
          Petition Generated Successfully!
        </Typography>
        <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
          <Alert severity="success" sx={{ mb: 3 }}>
            Your legal petition has been generated using AI. Please review it carefully before filing.
          </Alert>
          <Button
            variant="contained"
            size="large"
            startIcon={<DownloadIcon />}
            onClick={handleDownload}
          >
            Download Petition PDF
          </Button>
          <Button
            variant="outlined"
            sx={{ ml: 2 }}
            onClick={() => {
              setActiveStep(0)
              setGeneratedPdf(null)
            }}
          >
            Create Another
          </Button>
        </Paper>
      </Box>
    )
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        AI Petition Builder
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Answer simple questions and let AI generate a formal legal petition for you
      </Typography>

      <Paper elevation={2} sx={{ p: 4 }}>
        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {renderStepContent(activeStep)}

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
          >
            Back
          </Button>
          <Box>
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handleGenerate}
                disabled={loading}
              >
                {loading ? <CircularProgress size={24} /> : 'Generate Petition'}
              </Button>
            ) : (
              <Button variant="contained" onClick={handleNext}>
                Next
              </Button>
            )}
          </Box>
        </Box>
      </Paper>

      <Alert severity="info" sx={{ mt: 2 }}>
        <Typography variant="body2">
          💡 The AI will format your answers into a professional legal petition following Indian court standards.
        </Typography>
      </Alert>
    </Box>
  )
}
