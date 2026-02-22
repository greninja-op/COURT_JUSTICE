import { useState } from 'react'
import {
  Box, Typography, Paper, Grid, TextField, Button, Divider,
  FormControl, InputLabel, Select, MenuItem, Switch, FormControlLabel,
  Alert, Tabs, Tab
} from '@mui/material'
import {
  Save as SaveIcon,
  Security as SecurityIcon,
  Notifications as NotificationsIcon,
  Storage as StorageIcon,
  Email as EmailIcon
} from '@mui/icons-material'

function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  )
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState(0)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const [securitySettings, setSecuritySettings] = useState({
    jwt_expiry_days: 30,
    password_min_length: 8,
    require_2fa: false,
    session_timeout_minutes: 60,
    max_login_attempts: 5,
    lockout_duration_minutes: 30
  })

  const [notificationSettings, setNotificationSettings] = useState({
    email_notifications: true,
    sms_notifications: false,
    push_notifications: true,
    notify_case_updates: true,
    notify_hearing_reminders: true,
    notify_judgment_published: true,
    reminder_hours_before: 24
  })

  const [storageSettings, setStorageSettings] = useState({
    max_file_size_mb: 10,
    allowed_file_types: 'pdf,doc,docx,jpg,png',
    storage_provider: 'minio',
    auto_backup: true,
    backup_frequency_days: 7,
    retention_period_years: 10
  })

  const [emailSettings, setEmailSettings] = useState({
    smtp_host: 'smtp.gmail.com',
    smtp_port: 587,
    smtp_user: 'noreply@court.gov',
    smtp_password: '',
    from_email: 'noreply@court.gov',
    from_name: 'Court Justice System'
  })

  const handleSave = () => {
    setSuccess('Settings saved successfully!')
    setTimeout(() => setSuccess(''), 3000)
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        System Settings
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Configure system-wide settings and preferences
      </Typography>

      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper elevation={2}>
        <Tabs value={activeTab} onChange={(e, v) => setActiveTab(v)} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab icon={<SecurityIcon />} label="Security" />
          <Tab icon={<NotificationsIcon />} label="Notifications" />
          <Tab icon={<StorageIcon />} label="Storage" />
          <Tab icon={<EmailIcon />} label="Email" />
        </Tabs>

        {/* Security Settings */}
        <TabPanel value={activeTab} index={0}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="JWT Token Expiry (days)"
                  type="number"
                  value={securitySettings.jwt_expiry_days}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, jwt_expiry_days: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Minimum Password Length"
                  type="number"
                  value={securitySettings.password_min_length}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, password_min_length: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Session Timeout (minutes)"
                  type="number"
                  value={securitySettings.session_timeout_minutes}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, session_timeout_minutes: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Max Login Attempts"
                  type="number"
                  value={securitySettings.max_login_attempts}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, max_login_attempts: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Account Lockout Duration (minutes)"
                  type="number"
                  value={securitySettings.lockout_duration_minutes}
                  onChange={(e) => setSecuritySettings({ ...securitySettings, lockout_duration_minutes: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={securitySettings.require_2fa}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, require_2fa: e.target.checked })}
                    />
                  }
                  label="Require Two-Factor Authentication"
                />
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Notification Settings */}
        <TabPanel value={activeTab} index={1}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Notification Channels
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.email_notifications}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, email_notifications: e.target.checked })}
                    />
                  }
                  label="Email Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.sms_notifications}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, sms_notifications: e.target.checked })}
                    />
                  }
                  label="SMS Notifications"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.push_notifications}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, push_notifications: e.target.checked })}
                    />
                  }
                  label="Push Notifications"
                />
              </Grid>
              <Grid item xs={12}>
                <Divider />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle1" gutterBottom>
                  Notification Types
                </Typography>
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.notify_case_updates}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, notify_case_updates: e.target.checked })}
                    />
                  }
                  label="Case Status Updates"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.notify_hearing_reminders}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, notify_hearing_reminders: e.target.checked })}
                    />
                  }
                  label="Hearing Reminders"
                />
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.notify_judgment_published}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, notify_judgment_published: e.target.checked })}
                    />
                  }
                  label="Judgment Published"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Reminder Hours Before Hearing"
                  type="number"
                  value={notificationSettings.reminder_hours_before}
                  onChange={(e) => setNotificationSettings({ ...notificationSettings, reminder_hours_before: parseInt(e.target.value) })}
                />
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Storage Settings */}
        <TabPanel value={activeTab} index={2}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Max File Size (MB)"
                  type="number"
                  value={storageSettings.max_file_size_mb}
                  onChange={(e) => setStorageSettings({ ...storageSettings, max_file_size_mb: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Storage Provider</InputLabel>
                  <Select
                    value={storageSettings.storage_provider}
                    onChange={(e) => setStorageSettings({ ...storageSettings, storage_provider: e.target.value })}
                    label="Storage Provider"
                  >
                    <MenuItem value="minio">MinIO (Local)</MenuItem>
                    <MenuItem value="s3">Amazon S3</MenuItem>
                    <MenuItem value="azure">Azure Blob Storage</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Allowed File Types (comma-separated)"
                  value={storageSettings.allowed_file_types}
                  onChange={(e) => setStorageSettings({ ...storageSettings, allowed_file_types: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Backup Frequency (days)"
                  type="number"
                  value={storageSettings.backup_frequency_days}
                  onChange={(e) => setStorageSettings({ ...storageSettings, backup_frequency_days: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Data Retention Period (years)"
                  type="number"
                  value={storageSettings.retention_period_years}
                  onChange={(e) => setStorageSettings({ ...storageSettings, retention_period_years: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={storageSettings.auto_backup}
                      onChange={(e) => setStorageSettings({ ...storageSettings, auto_backup: e.target.checked })}
                    />
                  }
                  label="Enable Automatic Backups"
                />
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Email Settings */}
        <TabPanel value={activeTab} index={3}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="SMTP Host"
                  value={emailSettings.smtp_host}
                  onChange={(e) => setEmailSettings({ ...emailSettings, smtp_host: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="SMTP Port"
                  type="number"
                  value={emailSettings.smtp_port}
                  onChange={(e) => setEmailSettings({ ...emailSettings, smtp_port: parseInt(e.target.value) })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="SMTP Username"
                  value={emailSettings.smtp_user}
                  onChange={(e) => setEmailSettings({ ...emailSettings, smtp_user: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="SMTP Password"
                  type="password"
                  value={emailSettings.smtp_password}
                  onChange={(e) => setEmailSettings({ ...emailSettings, smtp_password: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="From Email"
                  type="email"
                  value={emailSettings.from_email}
                  onChange={(e) => setEmailSettings({ ...emailSettings, from_email: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="From Name"
                  value={emailSettings.from_name}
                  onChange={(e) => setEmailSettings({ ...emailSettings, from_name: e.target.value })}
                />
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        <Divider />
        <Box sx={{ p: 3 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            fullWidth
          >
            Save Settings
          </Button>
        </Box>
      </Paper>
    </Box>
  )
}
