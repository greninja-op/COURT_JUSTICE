import { useState, useEffect } from 'react'
import {
  Box, Typography, Paper, Grid, TextField, Button, Divider,
  FormControl, InputLabel, Select, MenuItem, Switch, FormControlLabel,
  Alert, Card, CardContent
} from '@mui/material'
import { Save as SaveIcon } from '@mui/icons-material'
import api from '../../api/axios'

export default function CourtSettings() {
  const [settings, setSettings] = useState({
    court_name: 'High Court of Kerala',
    court_address: 'Ernakulam, Kerala, India',
    court_email: 'hc.kerala@nic.in',
    court_phone: '+91-484-2395745',
    working_hours_start: '10:00',
    working_hours_end: '17:00',
    case_filing_fee: 500,
    max_adjournments: 3,
    hearing_duration_minutes: 30,
    enable_online_filing: true,
    enable_video_hearings: true,
    require_lawyer_for_filing: false,
    auto_assign_judges: true,
    cnr_prefix: 'KL-HC'
  })
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const response = await api.get('/admin/court-settings')
      setSettings(response.data)
    } catch (err) {
      console.error('Failed to fetch settings:', err)
    }
  }

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value })
  }

  const handleSave = async () => {
    try {
      await api.put('/admin/court-settings', settings)
      setSuccess('Settings saved successfully!')
      setError('')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Failed to save settings')
      setSuccess('')
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Court Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Configure court system parameters and operational settings
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Grid container spacing={3}>
        {/* Court Information */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Court Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Court Name"
                  value={settings.court_name}
                  onChange={(e) => handleChange('court_name', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="CNR Prefix"
                  value={settings.cnr_prefix}
                  onChange={(e) => handleChange('cnr_prefix', e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Court Address"
                  value={settings.court_address}
                  onChange={(e) => handleChange('court_address', e.target.value)}
                  multiline
                  rows={2}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Court Email"
                  type="email"
                  value={settings.court_email}
                  onChange={(e) => handleChange('court_email', e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Court Phone"
                  value={settings.court_phone}
                  onChange={(e) => handleChange('court_phone', e.target.value)}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Operational Settings */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Operational Settings
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Working Hours Start"
                  type="time"
                  value={settings.working_hours_start}
                  onChange={(e) => handleChange('working_hours_start', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Working Hours End"
                  type="time"
                  value={settings.working_hours_end}
                  onChange={(e) => handleChange('working_hours_end', e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Case Filing Fee (₹)"
                  type="number"
                  value={settings.case_filing_fee}
                  onChange={(e) => handleChange('case_filing_fee', parseInt(e.target.value))}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Max Adjournments"
                  type="number"
                  value={settings.max_adjournments}
                  onChange={(e) => handleChange('max_adjournments', parseInt(e.target.value))}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  fullWidth
                  label="Hearing Duration (min)"
                  type="number"
                  value={settings.hearing_duration_minutes}
                  onChange={(e) => handleChange('hearing_duration_minutes', parseInt(e.target.value))}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* System Features */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              System Features
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.enable_online_filing}
                    onChange={(e) => handleChange('enable_online_filing', e.target.checked)}
                  />
                }
                label="Enable Online Case Filing"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.enable_video_hearings}
                    onChange={(e) => handleChange('enable_video_hearings', e.target.checked)}
                  />
                }
                label="Enable Video Hearings"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.require_lawyer_for_filing}
                    onChange={(e) => handleChange('require_lawyer_for_filing', e.target.checked)}
                  />
                }
                label="Require Lawyer for Filing"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.auto_assign_judges}
                    onChange={(e) => handleChange('auto_assign_judges', e.target.checked)}
                  />
                }
                label="Auto-Assign Judges to Cases"
              />
            </Box>
          </Paper>
        </Grid>

        {/* Save Button */}
        <Grid item xs={12}>
          <Button
            variant="contained"
            size="large"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            fullWidth
          >
            Save All Settings
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}
