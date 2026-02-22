import { useState, useEffect } from 'react'
import {
  Box, Typography, Paper, Grid, TextField, Button, Avatar, IconButton,
  Switch, FormControlLabel, Alert, Divider, Card, CardContent, Chip
} from '@mui/material'
import {
  Edit as EditIcon,
  CloudUpload as UploadIcon,
  Save as SaveIcon,
  Verified as VerifiedIcon,
  Lock as LockIcon
} from '@mui/icons-material'
import api from '../../api/axios'

export default function JudgeProfile() {
  const [profile, setProfile] = useState({
    full_name: '',
    email: '',
    phone: '',
    address: '',
    court_assignment: 'High Court of Kerala - Hall 4',
    digital_signature_url: '',
    is_on_leave: false,
    leave_start_date: '',
    leave_end_date: ''
  })
  const [editing, setEditing] = useState(false)
  const [signatureFile, setSignatureFile] = useState(null)
  const [signaturePreview, setSignaturePreview] = useState(null)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await api.get('/user/profile')
      setProfile(response.data)
      if (response.data.digital_signature_url) {
        setSignaturePreview(response.data.digital_signature_url)
      }
    } catch (err) {
      setError('Failed to load profile')
    }
  }

  const handleChange = (field, value) => {
    setProfile({ ...profile, [field]: value })
  }

  const handleSignatureSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG, JPG)')
      return
    }

    // Validate file size (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setError('Signature file must be less than 2MB')
      return
    }

    setSignatureFile(file)
    
    // Create preview
    const reader = new FileReader()
    reader.onloadend = () => {
      setSignaturePreview(reader.result)
    }
    reader.readAsDataURL(file)
    setError('')
  }

  const handleSave = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      // Upload signature if changed
      if (signatureFile) {
        const formData = new FormData()
        formData.append('signature', signatureFile)
        
        const uploadResponse = await api.post('/judge/upload-signature', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        })
        
        profile.digital_signature_url = uploadResponse.data.signature_url
      }

      // Update profile
      await api.put('/user/profile', profile)
      
      setSuccess('Profile updated successfully!')
      setEditing(false)
      setSignatureFile(null)
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  const handleLeaveToggle = async (checked) => {
    setProfile({ ...profile, is_on_leave: checked })
    
    if (!checked) {
      // Clear leave dates when turning off
      setProfile({ 
        ...profile, 
        is_on_leave: false,
        leave_start_date: '',
        leave_end_date: ''
      })
    }
  }

  const user = JSON.parse(localStorage.getItem('user') || '{}')

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Profile & Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Manage your judicial account and preferences
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {/* Profile Header */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Avatar sx={{ width: 80, height: 80, bgcolor: 'error.main', fontSize: 32 }}>
                  {user.full_name?.charAt(0) || 'J'}
                </Avatar>
                <Box>
                  <Typography variant="h5">{user.full_name || 'Judge'}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {user.email || 'judge@court.gov'}
                  </Typography>
                  <Chip 
                    icon={<VerifiedIcon />} 
                    label="Verified Judge" 
                    color="error" 
                    size="small" 
                    sx={{ mt: 1 }}
                  />
                </Box>
              </Box>
              <IconButton 
                color="primary" 
                onClick={() => setEditing(!editing)}
                disabled={loading}
              >
                <EditIcon />
              </IconButton>
            </Box>
          </Paper>
        </Grid>

        {/* Basic Information */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Basic Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={profile.full_name}
                  onChange={(e) => handleChange('full_name', e.target.value)}
                  disabled={!editing}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  value={profile.email}
                  disabled
                  helperText="Email cannot be changed"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={profile.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  disabled={!editing}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address"
                  value={profile.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  disabled={!editing}
                  multiline
                  rows={2}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Court Assignment (Read-Only) */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Court Assignment
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Card variant="outlined" sx={{ bgcolor: 'grey.50', mb: 2 }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <LockIcon color="action" fontSize="small" />
                  <Typography variant="caption" color="text.secondary">
                    Assigned by Administration
                  </Typography>
                </Box>
                <Typography variant="h6" color="error.main">
                  {profile.court_assignment}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  This is your current jurisdiction. Contact admin to request changes.
                </Typography>
              </CardContent>
            </Card>

            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="body2">
                All cases assigned to you will be heard in this courtroom.
              </Typography>
            </Alert>
          </Paper>
        </Grid>

        {/* Digital Signature Upload */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Digital Signature
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Upload your official signature for automatic stamping on judgments
            </Typography>

            {signaturePreview ? (
              <Card variant="outlined" sx={{ mt: 2, mb: 2, p: 2, textAlign: 'center', bgcolor: 'grey.50' }}>
                <img 
                  src={signaturePreview} 
                  alt="Digital Signature" 
                  style={{ maxWidth: '100%', maxHeight: 150, objectFit: 'contain' }}
                />
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                  Current Signature
                </Typography>
              </Card>
            ) : (
              <Alert severity="warning" sx={{ mt: 2, mb: 2 }}>
                No signature uploaded. Judgments cannot be auto-signed without a signature.
              </Alert>
            )}

            <Button
              variant="outlined"
              component="label"
              startIcon={<UploadIcon />}
              fullWidth
              disabled={!editing}
            >
              {signaturePreview ? 'Change Signature' : 'Upload Signature'}
              <input
                type="file"
                hidden
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleSignatureSelect}
              />
            </Button>

            <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
              Accepted formats: PNG, JPG (Max 2MB). Transparent PNG recommended.
            </Typography>
          </Paper>
        </Grid>

        {/* Availability Toggle */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Availability Status
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            <FormControlLabel
              control={
                <Switch
                  checked={profile.is_on_leave}
                  onChange={(e) => handleLeaveToggle(e.target.checked)}
                  color="error"
                  disabled={!editing}
                />
              }
              label={
                <Box>
                  <Typography variant="body1">Mark as On Leave</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Prevents new hearing assignments during leave period
                  </Typography>
                </Box>
              }
            />

            {profile.is_on_leave && (
              <Box sx={{ mt: 3 }}>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Leave Start Date"
                      type="date"
                      value={profile.leave_start_date}
                      onChange={(e) => handleChange('leave_start_date', e.target.value)}
                      disabled={!editing}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label="Leave End Date"
                      type="date"
                      value={profile.leave_end_date}
                      onChange={(e) => handleChange('leave_end_date', e.target.value)}
                      disabled={!editing}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                </Grid>
                <Alert severity="warning" sx={{ mt: 2 }}>
                  <Typography variant="body2">
                    During this period, the system will not assign new hearings to you.
                    Existing hearings will need to be rescheduled manually.
                  </Typography>
                </Alert>
              </Box>
            )}

            {!profile.is_on_leave && (
              <Alert severity="success" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  You are currently available for hearing assignments.
                </Typography>
              </Alert>
            )}
          </Paper>
        </Grid>

        {/* Save Button */}
        {editing && (
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setEditing(false)
                  setSignatureFile(null)
                  fetchProfile()
                }}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSave}
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </Box>
          </Grid>
        )}
      </Grid>
    </Box>
  )
}
