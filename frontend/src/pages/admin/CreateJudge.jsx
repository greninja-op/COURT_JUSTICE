import { useState } from 'react'
import {
  Box, Paper, Typography, TextField, Button, Alert,
  Grid, InputAdornment, IconButton, Snackbar
} from '@mui/material'
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Badge as BadgeIcon,
  Gavel as GavelIcon,
  Lock as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material'
import api from '../../api/axios'

export default function CreateJudge() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    employee_id: '',
    court_hall_number: '',
    password: '',
    confirmPassword: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const validateForm = () => {
    if (!formData.full_name || !formData.email || !formData.employee_id || !formData.password) {
      setError('All fields except Court Hall Number are required')
      return false
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long')
      return false
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return false
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address')
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      setLoading(true)
      setError('')

      const { confirmPassword, ...judgeData } = formData
      
      await api.post('/admin/create-judge', judgeData)
      
      // Success - show animation and clear form
      setSuccess(true)
      setFormData({
        full_name: '',
        email: '',
        employee_id: '',
        court_hall_number: '',
        password: '',
        confirmPassword: ''
      })
    } catch (err) {
      console.error('Create judge error:', err)
      setError(err.response?.data?.message || 'Failed to create judge account')
    } finally {
      setLoading(false)
    }
  }

  const handleCloseSuccess = () => {
    setSuccess(false)
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ color: '#1e40af', fontWeight: 700 }}>
          Appoint New Judge
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Create a new judge account to expand the judicial bench
        </Typography>
      </Box>

      {/* Form */}
      <Paper elevation={3} sx={{ p: 4, maxWidth: 800 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <GavelIcon sx={{ fontSize: 32, color: '#3b82f6', mr: 2 }} />
          <Typography variant="h6" fontWeight="600">
            Judge Account Details
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            {/* Full Name */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                placeholder="Hon. Justice John Doe"
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                placeholder="judge.doe@court.gov"
              />
            </Grid>

            {/* Employee ID */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Employee ID"
                name="employee_id"
                value={formData.employee_id}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <BadgeIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                placeholder="JDG-2026-001"
              />
            </Grid>

            {/* Court Hall Number */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Court Hall Number (Optional)"
                name="court_hall_number"
                value={formData.court_hall_number}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <GavelIcon color="action" />
                    </InputAdornment>
                  ),
                }}
                placeholder="Hall 3A"
              />
            </Grid>

            {/* Password */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                placeholder="Min. 8 characters"
                helperText="Minimum 8 characters required"
              />
            </Grid>

            {/* Confirm Password */}
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Confirm Password"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge="end"
                      >
                        {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                placeholder="Re-enter password"
              />
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 2 }}>
                <Button
                  variant="outlined"
                  onClick={() => setFormData({
                    full_name: '',
                    email: '',
                    employee_id: '',
                    court_hall_number: '',
                    password: '',
                    confirmPassword: ''
                  })}
                  disabled={loading}
                >
                  Clear Form
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    bgcolor: '#3b82f6',
                    '&:hover': { bgcolor: '#2563eb' },
                    px: 4
                  }}
                >
                  {loading ? 'Creating...' : 'Create Judge Account'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>

      {/* Success Snackbar */}
      <Snackbar
        open={success}
        autoHideDuration={6000}
        onClose={handleCloseSuccess}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSuccess}
          severity="success"
          icon={<CheckCircleIcon />}
          sx={{ width: '100%', fontSize: '1rem' }}
        >
          Judge account created successfully! The judge can now log in with their credentials.
        </Alert>
      </Snackbar>
    </Box>
  )
}
