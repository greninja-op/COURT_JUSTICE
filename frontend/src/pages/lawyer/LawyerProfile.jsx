import { useState } from 'react'
import {
  Box, Typography, Paper, Grid, TextField, Button, Avatar,
  FormControl, InputLabel, Select, MenuItem, Chip, Card, CardContent,
  IconButton, Switch, FormControlLabel, Fab
} from '@mui/material'
import {
  CameraAlt as CameraIcon,
  Save as SaveIcon,
  Verified as VerifiedIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  Gavel as GavelIcon,
  Add as AddIcon,
  Close as CloseIcon
} from '@mui/icons-material'

// Mock Lawyer Profile Data
const mockLawyerProfile = {
  name: "Adv. Rahul Nair",
  email: "rahul.nair@law.com",
  phone: "+91 98765 43210",
  barCouncilId: "K/789/2015",
  specializations: ["Criminal Law", "Property Disputes", "Family Court", "Cyber Law"],
  courtOfPractice: "High Court of Kerala",
  experience: "12",
  officeAddress: "Chamber No. 45, High Court Complex, Ernakulam, Kerala - 682031",
  bio: "Senior Advocate with 12 years of experience specializing in criminal defense, property disputes, and family court matters. Successfully handled over 200+ cases with a strong track record in bail applications and constitutional matters.",
  acceptingNewCases: true,
  stats: {
    casesWon: 145,
    totalClients: 300,
    rating: 4.8
  }
}


const specializationOptions = [
  "Criminal Law",
  "Civil Law",
  "Family Court",
  "Property Disputes",
  "Corporate Law",
  "Constitutional Law",
  "Cyber Law",
  "Tax Law",
  "Labour Law",
  "Consumer Protection"
]

export default function LawyerProfile() {
  const [profile, setProfile] = useState(mockLawyerProfile)
  const [avatarFile, setAvatarFile] = useState(null)
  const [newSpecialization, setNewSpecialization] = useState('')

  const handleChange = (field) => (event) => {
    setProfile({
      ...profile,
      [field]: event.target.value
    })
  }

  const handleToggle = (field) => (event) => {
    setProfile({
      ...profile,
      [field]: event.target.checked
    })
  }

  const handleAvatarChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      setAvatarFile(URL.createObjectURL(file))
    }
  }

  const handleAddSpecialization = () => {
    if (newSpecialization && !profile.specializations.includes(newSpecialization)) {
      setProfile({
        ...profile,
        specializations: [...profile.specializations, newSpecialization]
      })
      setNewSpecialization('')
    }
  }

  const handleRemoveSpecialization = (spec) => {
    setProfile({
      ...profile,
      specializations: profile.specializations.filter(s => s !== spec)
    })
  }

  const handleSave = () => {
    alert('Profile updated successfully!')
    console.log('Updated profile:', profile)
  }

  return (
    <Box sx={{ pb: 10 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 600 }}>
          Legal Practitioner Profile & Settings
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your professional profile visible to clients
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column: Edit Details */}
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4 }}>
            {/* Profile Picture Section */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4, pb: 3, borderBottom: 1, borderColor: 'divider' }}>
              <Box sx={{ position: 'relative' }}>
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    border: '3px solid',
                    borderColor: 'primary.main',
                    fontSize: '2.5rem'
                  }}
                  src={avatarFile}
                >
                  {profile.name.charAt(4)}
                </Avatar>
                <IconButton
                  component="label"
                  sx={{
                    position: 'absolute',
                    bottom: -5,
                    right: -5,
                    bgcolor: 'primary.main',
                    color: 'white',
                    '&:hover': { bgcolor: 'primary.dark' },
                    boxShadow: 2
                  }}
                  size="small"
                >
                  <CameraIcon fontSize="small" />
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleAvatarChange}
                  />
                </IconButton>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="h6" fontWeight="bold">
                    {profile.name}
                  </Typography>
                  <Chip
                    icon={<VerifiedIcon />}
                    label="Verified Practitioner"
                    size="small"
                    color="success"
                  />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Upload a professional photo for your public profile
                </Typography>
              </Box>
            </Box>

            {/* Professional Info Section */}
            <Typography variant="h6" gutterBottom sx={{ mb: 2, color: 'primary.main' }}>
              Professional Information
            </Typography>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  value={profile.name}
                  onChange={handleChange('name')}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Bar Council Enrollment No."
                  value={profile.barCouncilId}
                  helperText="Your license ID"
                  InputProps={{
                    readOnly: true
                  }}
                  sx={{ bgcolor: 'grey.50' }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Years of Experience"
                  type="number"
                  value={profile.experience}
                  onChange={handleChange('experience')}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Court of Practice"
                  value={profile.courtOfPractice}
                  onChange={handleChange('courtOfPractice')}
                  placeholder="e.g., High Court of Kerala"
                />
              </Grid>
            </Grid>

            {/* Specialization Tags */}
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom sx={{ mt: 3 }}>
              Areas of Specialization
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
              {profile.specializations.map((spec) => (
                <Chip
                  key={spec}
                  label={spec}
                  onDelete={() => handleRemoveSpecialization(spec)}
                  color="primary"
                  variant="outlined"
                  deleteIcon={<CloseIcon />}
                />
              ))}
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <FormControl size="small" sx={{ flex: 1 }}>
                <Select
                  value={newSpecialization}
                  onChange={(e) => setNewSpecialization(e.target.value)}
                  displayEmpty
                >
                  <MenuItem value="" disabled>
                    Select specialization to add
                  </MenuItem>
                  {specializationOptions
                    .filter(opt => !profile.specializations.includes(opt))
                    .map((opt) => (
                      <MenuItem key={opt} value={opt}>
                        {opt}
                      </MenuItem>
                    ))}
                </Select>
              </FormControl>
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddSpecialization}
                disabled={!newSpecialization}
              >
                Add
              </Button>
            </Box>

            {/* Contact & Availability */}
            <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2, color: 'primary.main' }}>
              Contact & Availability
            </Typography>

            <Grid container spacing={2} sx={{ mb: 2 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  value={profile.email}
                  InputProps={{
                    readOnly: true
                  }}
                  sx={{ bgcolor: 'grey.50' }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  value={profile.phone}
                  onChange={handleChange('phone')}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Office Address"
                  value={profile.officeAddress}
                  onChange={handleChange('officeAddress')}
                  multiline
                  rows={2}
                />
              </Grid>
            </Grid>

            <FormControlLabel
              control={
                <Switch
                  checked={profile.acceptingNewCases}
                  onChange={handleToggle('acceptingNewCases')}
                  color="success"
                />
              }
              label={
                <Box>
                  <Typography variant="body1" fontWeight="bold">
                    Accepting New Cases
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {profile.acceptingNewCases 
                      ? 'Civilians can send you case requests' 
                      : 'Your profile is hidden from client search'}
                  </Typography>
                </Box>
              }
            />

            {/* Bio Section */}
            <Typography variant="h6" gutterBottom sx={{ mt: 4, mb: 2, color: 'primary.main' }}>
              Professional Bio
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={5}
              label="About Me"
              value={profile.bio}
              onChange={handleChange('bio')}
              placeholder="Write a brief professional summary highlighting your expertise and experience..."
              helperText={`${profile.bio.length}/500 characters`}
            />
          </Paper>
        </Grid>

        {/* Right Column: Public Preview (Digital Visiting Card) */}
        <Grid item xs={12} md={5}>
          <Box sx={{ position: 'sticky', top: 20 }}>
            <Typography variant="h6" gutterBottom sx={{ color: 'text.secondary', mb: 2 }}>
              Public Profile Preview
            </Typography>
            <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 2 }}>
              This is how civilians will see your profile in search results
            </Typography>

            {/* Digital Visiting Card */}
            <Card elevation={6} sx={{ border: 2, borderColor: 'primary.main' }}>
              <Box
                sx={{
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  color: 'white',
                  p: 3,
                  textAlign: 'center'
                }}
              >
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    margin: '0 auto',
                    border: '3px solid white',
                    fontSize: '2rem',
                    mb: 1
                  }}
                  src={avatarFile}
                >
                  {profile.name.charAt(4)}
                </Avatar>
                <Typography variant="h5" fontWeight="bold">
                  {profile.name}
                </Typography>
                <Chip
                  icon={<VerifiedIcon />}
                  label="Verified Practitioner"
                  size="small"
                  sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', mt: 1 }}
                />
              </Box>

              <CardContent sx={{ p: 3 }}>
                {/* Bar Council ID */}
                <Box sx={{ mb: 2, p: 1.5, bgcolor: 'grey.50', borderRadius: 1 }}>
                  <Typography variant="caption" color="text.secondary" display="block">
                    Bar Council Enrollment
                  </Typography>
                  <Typography variant="body1" fontWeight="bold" color="primary">
                    {profile.barCouncilId}
                  </Typography>
                </Box>

                {/* Experience & Court */}
                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Experience
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      {profile.experience} Years
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Success Rate
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="success.main">
                      {profile.stats.rating}/5.0
                    </Typography>
                  </Grid>
                </Grid>

                {/* Court of Practice */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <GavelIcon color="action" fontSize="small" />
                  <Typography variant="body2" color="text.secondary">
                    {profile.courtOfPractice}
                  </Typography>
                </Box>

                {/* Specializations */}
                <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                  Specializations
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                  {profile.specializations.map((spec) => (
                    <Chip key={spec} label={spec} size="small" color="primary" />
                  ))}
                </Box>

                {/* Contact Info */}
                <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <PhoneIcon fontSize="small" color="action" />
                    <Typography variant="body2">{profile.phone}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <LocationIcon fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {profile.officeAddress}
                    </Typography>
                  </Box>
                </Box>

                {/* Availability Status */}
                <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                  <Chip
                    label={profile.acceptingNewCases ? "Accepting New Cases" : "Not Available"}
                    color={profile.acceptingNewCases ? "success" : "default"}
                    sx={{ width: '100%' }}
                  />
                </Box>
              </CardContent>
            </Card>

            {/* Stats Preview */}
            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {profile.stats.casesWon}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Cases Won
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="h4" color="primary" fontWeight="bold">
                      {profile.stats.totalClients}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Total Clients
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        </Grid>
      </Grid>

      {/* Floating Save Button */}
      <Fab
        color="primary"
        variant="extended"
        onClick={handleSave}
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          px: 4
        }}
      >
        <SaveIcon sx={{ mr: 1 }} />
        Save Changes
      </Fab>
    </Box>
  )
}
