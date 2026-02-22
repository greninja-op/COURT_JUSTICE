import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Card
} from '@mui/material'
import api from '../api/axios' // Phase 6: Use API bridge

// Phase 6: Civilian Registration Form (connects to Phase 3 backend)
export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    full_name: '',
    phone: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    try {
      // Phase 6: Connect to Phase 3 endpoint /auth/signup/civilian
      const response = await api.post('/auth/signup/civilian', {
        email: formData.email,
        password: formData.password,
        full_name: formData.full_name,
        phone: formData.phone
      })

      // Phase 6: Save token and redirect (civilians are auto-verified)
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('role', response.data.role)
      
      setSuccess(true)
      setTimeout(() => {
        navigate('/civilian') // Phase 6: Redirect to civilian dashboard
      }, 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card sx={{ p: 4, boxShadow: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          New User Registration
        </Typography>
        <Typography variant="body1" align="center" color="textSecondary" mb={3}>
          Create your Court Justice account
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Registration successful! Redirecting to dashboard...
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Full Name"
            value={formData.full_name}
            onChange={(e) => setFormData({...formData, full_name: e.target.value})}
            required
            fullWidth
          />

          <TextField
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            fullWidth
          />

          <TextField
            label="Phone Number"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            required
            fullWidth
          />

          <TextField
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
            fullWidth
            helperText="Minimum 6 characters"
          />

          <TextField
            label="Confirm Password"
            type="password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            required
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{ mt: 2 }}
            disabled={success}
          >
            Register as Civilian
          </Button>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2">
            Already have an account?{' '}
            <Link to="/login" style={{ textDecoration: 'none', color: '#1976d2' }}>
              Login here
            </Link>
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Are you a lawyer?{' '}
            <Link to="/register/lawyer" style={{ textDecoration: 'none', color: '#1976d2' }}>
              Register as Lawyer
            </Link>
          </Typography>
        </Box>
      </Card>
    </Container>
  )
}
