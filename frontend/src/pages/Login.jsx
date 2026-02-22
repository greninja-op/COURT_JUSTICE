import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Card,
  Link as MuiLink,
  Alert
} from '@mui/material'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    
    console.log('🔵 [LOGIN] Starting login...')
    
    try {
      // Use fetch instead of axios to avoid any interceptor issues
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: username,
          password: password
        })
      })
      
      console.log('🟢 [LOGIN] Response status:', response.status)
      
      if (!response.ok) {
        throw new Error('Login failed')
      }
      
      const data = await response.json()
      console.log('🟢 [LOGIN] Response data:', data)
      console.log('🟢 [LOGIN] data.token:', data.token)
      console.log('🟢 [LOGIN] data.role:', data.role)
      console.log('🟢 [LOGIN] data.user:', data.user)
      
      // Extract token and role - handle both structures
      const token = data.token
      const role = data.role || data.user?.role
      
      console.log('💾 [LOGIN] Extracted - token:', token ? 'EXISTS' : 'MISSING', '| role:', role)
      
      if (!token || !role) {
        console.error('❌ [LOGIN] Missing token or role!')
        setError('Login failed: Invalid server response')
        setLoading(false)
        return
      }
      
      // Clear and save to localStorage
      localStorage.clear()
      localStorage.setItem('token', token)
      localStorage.setItem('role', role)
      localStorage.setItem('user', JSON.stringify(data))
      
      console.log('✅ [LOGIN] Saved to localStorage')
      console.log('✅ [LOGIN] Verify - token:', localStorage.getItem('token') ? 'OK' : 'FAIL')
      console.log('✅ [LOGIN] Verify - role:', localStorage.getItem('role'))
      
      // Navigate based on role
      let path = '/civilian'
      if (role === 'JUDGE') path = '/judge'
      else if (role === 'LAWYER') path = '/lawyer'
      else if (role === 'ADMIN') path = '/admin'
      
      console.log('🚀 [LOGIN] Navigating to:', path)
      navigate(path, { replace: true })
      
    } catch (err) {
      console.error('❌ [LOGIN] Error:', err)
      setError('Login failed. Please check your credentials.')
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 10 }}>
      <Card sx={{ p: 4, boxShadow: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          ⚖️ Court Justice Portal
        </Typography>
        <Typography variant="body1" align="center" color="textSecondary" mb={3}>
          Secure Judicial Access System
        </Typography>
        
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        
        <Box component="form" onSubmit={handleLogin} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField 
            label="Username" 
            variant="outlined" 
            fullWidth 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            InputLabelProps={{ shrink: true }}
            placeholder="Enter your username"
            required
            autoFocus
            disabled={loading}
          />
          <TextField 
            label="Password" 
            type="password" 
            variant="outlined" 
            fullWidth 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputLabelProps={{ shrink: true }}
            placeholder="Enter your password"
            required
            disabled={loading}
          />
          <Button 
            type="submit" 
            variant="contained" 
            size="large" 
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Access Portal'}
          </Button>
        </Box>
        
        {/* Test Credentials Box */}
        <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
          <Typography variant="caption" display="block" gutterBottom fontWeight="bold">
            Test Accounts (Password: #qwertyu)
          </Typography>
          <Typography variant="caption" display="block">
            • <strong>civil</strong> - Civilian User
          </Typography>
          <Typography variant="caption" display="block">
            • <strong>lawyer</strong> - Lawyer User
          </Typography>
          <Typography variant="caption" display="block">
            • <strong>judge</strong> - Judge User
          </Typography>
          <Typography variant="caption" display="block">
            • <strong>admin</strong> - Admin User
          </Typography>
        </Box>
        
        {/* Links for registration */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <MuiLink component={Link} to="/register/lawyer" sx={{ mr: 2 }}>
            Register as New Lawyer
          </MuiLink>
          <span>|</span>
          <MuiLink component={Link} to="/register" sx={{ ml: 2 }}>
            New User Signup
          </MuiLink>
        </Box>
      </Card>
    </Container>
  )
}
