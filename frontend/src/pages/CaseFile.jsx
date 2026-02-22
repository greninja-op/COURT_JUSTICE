import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Stepper,
  Step,
  StepLabel,
  Alert
} from '@mui/material'
import api from '../api/axios' // Use API bridge

// 2. Civilian Module: "File a Case" Page - As per spec
export default function CaseFile() {
  const [activeStep, setActiveStep] = useState(0)
  const [formData, setFormData] = useState({
    petitioner_name: '',
    petitioner_address: '',
    petitioner_phone: '',
    respondent_name: '',
    respondent_address: ''
  })
  const [file, setFile] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const navigate = useNavigate()

  const steps = ['Plaintiff Details', 'Defendant Details', 'Upload Plaint', 'Payment']

  const handleNext = () => {
    setActiveStep((prev) => prev + 1)
  }

  const handleBack = () => {
    setActiveStep((prev) => prev - 1)
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleSubmit = async () => {
    const data = new FormData()
    Object.keys(formData).forEach(key => data.append(key, formData[key]))
    if (file) data.append('petition_pdf', file) // Fixed: Changed from 'petition' to 'petition_pdf'
    
    try {
      const token = localStorage.getItem('token')
      await api.post('/cases/file', data, {
        headers: { 
          'Content-Type': 'multipart/form-data'
        }
      })
      alert('Case filed successfully!')
      navigate('/dashboard')
    } catch (error) {
      alert('Error: ' + (error.response?.data?.message || 'Unknown error'))
    }
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        // Step 1 (Plaintiff): Inputs for Name, Address, Phone
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Plaintiff Information</Typography>
            <TextField
              fullWidth
              label="Your Name"
              value={formData.petitioner_name}
              onChange={(e) => setFormData({...formData, petitioner_name: e.target.value})}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Your Address"
              value={formData.petitioner_address}
              onChange={(e) => setFormData({...formData, petitioner_address: e.target.value})}
              margin="normal"
              multiline
              rows={2}
              required
            />
            <TextField
              fullWidth
              label="Your Phone"
              value={formData.petitioner_phone}
              onChange={(e) => setFormData({...formData, petitioner_phone: e.target.value})}
              margin="normal"
              required
            />
          </Box>
        )
      
      case 1:
        // Step 2 (Defendant): Inputs for Who you are suing
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Defendant Information</Typography>
            <TextField
              fullWidth
              label="Defendant Name (Who you are suing)"
              value={formData.respondent_name}
              onChange={(e) => setFormData({...formData, respondent_name: e.target.value})}
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Defendant Address"
              value={formData.respondent_address}
              onChange={(e) => setFormData({...formData, respondent_address: e.target.value})}
              margin="normal"
              multiline
              rows={2}
            />
          </Box>
        )
      
      case 2:
        // Step 3 (The Plaint): A large "Drag & Drop" zone to upload the Petition PDF
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Upload Petition Document</Typography>
            <Box
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              sx={{
                border: dragActive ? '3px dashed #1976d2' : '2px dashed #ccc',
                borderRadius: 2,
                p: 4,
                textAlign: 'center',
                bgcolor: dragActive ? '#e3f2fd' : '#fafafa',
                cursor: 'pointer',
                minHeight: 200,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <Typography variant="body1" gutterBottom>
                {file ? `Selected: ${file.name}` : 'Drag & Drop your Petition PDF here'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                or
              </Typography>
              <Button variant="contained" component="label" sx={{ mt: 2 }}>
                Browse Files
                <input 
                  type="file" 
                  hidden 
                  accept=".pdf"
                  onChange={(e) => setFile(e.target.files[0])} 
                />
              </Button>
            </Box>
          </Box>
        )
      
      case 3:
        // Step 4 (Payment): "Pay Court Fee" button (Mock payment for now)
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Payment</Typography>
            <Alert severity="info" sx={{ mb: 2 }}>
              Court Filing Fee: ₹500 (Mock Payment)
            </Alert>
            <Typography variant="body2" sx={{ mb: 2 }}>
              Review your case details and proceed with payment.
            </Typography>
            <Button 
              fullWidth 
              variant="contained" 
              color="success"
              onClick={handleSubmit}
            >
              Pay Court Fee & File Case
            </Button>
          </Box>
        )
      
      default:
        return null
    }
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom align="center">
            File a New Case
          </Typography>
          
          <Stepper activeStep={activeStep} sx={{ mt: 3, mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {renderStepContent(activeStep)}

          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            {activeStep < steps.length - 1 && (
              <Button
                variant="contained"
                onClick={handleNext}
              >
                Next
              </Button>
            )}
          </Box>
        </Paper>
      </Box>
    </Container>
  )
}
