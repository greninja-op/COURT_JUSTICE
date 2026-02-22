import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Avatar,
  IconButton,
  Chip,
  Tabs,
  Tab,
  Card,
  CardContent,
  Divider,
  Badge,
  Snackbar,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Skeleton,
  CircularProgress
} from '@mui/material';
import {
  Edit as EditIcon,
  CameraAlt as CameraIcon,
  Verified as VerifiedIcon,
  Gavel as GavelIcon,
  Description as DocumentIcon,
  Message as MessageIcon,
  LinkOff as UnlinkIcon,
  Upload as UploadIcon,
  Visibility as ViewIcon,
  PersonAdd as FindLawyerIcon,
  Lock as LockIcon
} from '@mui/icons-material';
import api from '../../api/axios';

export default function Profile() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [activeTab, setActiveTab] = useState(0);
  const [isEditing, setIsEditing] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(true);
  const [originalData, setOriginalData] = useState(null);
  
  // User Data State
  const [profileData, setProfileData] = useState({
    name: '',
    civilianId: '',
    dob: '',
    gender: 'Male',
    phone: '',
    email: '',
    address: '',
    aadhaarVerified: true,
    aadhaarLast4: '8899',
    activeCases: 2,
    linkedLawyers: 1
  });

  // Password Change State
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordSection, setShowPasswordSection] = useState(false);

  // Fetch profile data on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await api.get('/api/users/profile');
        
        if (response.data.success) {
          const userData = response.data.user;
          const formattedData = {
            name: userData.full_name || '',
            civilianId: `CIV-${userData.id}`,
            dob: userData.dob || '',
            gender: userData.gender || 'Male',
            phone: userData.phone || '',
            email: userData.email || '',
            address: userData.address || '',
            aadhaarVerified: true,
            aadhaarLast4: '8899',
            activeCases: 2,
            linkedLawyers: 1
          };
          setProfileData(formattedData);
          setOriginalData(formattedData);
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
        setSnackbar({
          open: true,
          message: error.response?.data?.message || 'Failed to load profile',
          severity: 'error'
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Lawyer Connection State
  const [linkedLawyer, setLinkedLawyer] = useState({
    name: 'Adv. Rahul Nair',
    barId: 'KL/2015/12345',
    specialization: 'Criminal Defense',
    status: 'Active',
    phone: '+91 98765 12345',
    email: 'rahul.nair@lawfirm.com'
  });

  const [documents, setDocuments] = useState([
    { id: 1, name: 'Aadhaar Card', type: 'Identity Proof', status: 'Verified', uploadedOn: '15 Jan 2026' },
    { id: 2, name: 'PAN Card', type: 'Identity Proof', status: 'Verified', uploadedOn: '15 Jan 2026' },
    { id: 3, name: 'Address Proof', type: 'Residence Proof', status: 'Pending', uploadedOn: '20 Jan 2026' }
  ]);

  // Handler: Toggle Edit Mode
  const handleEditToggle = async () => {
    if (isEditing) {
      await handleSaveChanges();
    } else {
      setIsEditing(true);
    }
  };

  // Handler: Save Changes (from button)
  const handleSaveChanges = async () => {
    // Validation
    if (!profileData.name.trim()) {
      setSnackbar({ open: true, message: 'Name cannot be empty', severity: 'error' });
      return;
    }
    if (!profileData.phone.trim()) {
      setSnackbar({ open: true, message: 'Phone number cannot be empty', severity: 'error' });
      return;
    }

    try {
      const response = await api.put('/api/users/profile', {
        full_name: profileData.name,
        phone: profileData.phone,
        address: profileData.address,
        email: profileData.email
      });

      if (response.data.success) {
        const userData = response.data.user;
        const updatedData = {
          ...profileData,
          name: userData.full_name,
          phone: userData.phone,
          email: userData.email,
          address: userData.address
        };
        setProfileData(updatedData);
        setOriginalData(updatedData);
        
        // Update localStorage
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        storedUser.full_name = userData.full_name;
        storedUser.email = userData.email;
        localStorage.setItem('user', JSON.stringify(storedUser));
        setUser(storedUser);

        setSnackbar({ open: true, message: 'Profile Updated Successfully!', severity: 'success' });
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Failed to update profile:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to update profile',
        severity: 'error'
      });
    }
  };

  // Handler: Cancel Edit
  const handleCancelEdit = () => {
    setProfileData(originalData);
    setIsEditing(false);
    setSnackbar({ open: true, message: 'Changes discarded', severity: 'info' });
  };

  // Handler: Change Password
  const handleChangePassword = async () => {
    // Validation
    if (!passwordData.currentPassword) {
      setSnackbar({ open: true, message: 'Current password is required', severity: 'error' });
      return;
    }
    if (!passwordData.newPassword) {
      setSnackbar({ open: true, message: 'New password is required', severity: 'error' });
      return;
    }
    if (passwordData.newPassword.length < 6) {
      setSnackbar({ open: true, message: 'Password must be at least 6 characters', severity: 'error' });
      return;
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setSnackbar({ open: true, message: 'Passwords do not match', severity: 'error' });
      return;
    }

    try {
      const response = await api.put('/api/users/profile', {
        current_password: passwordData.currentPassword,
        new_password: passwordData.newPassword
      });

      if (response.data.success) {
        setSnackbar({ open: true, message: 'Password changed successfully!', severity: 'success' });
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setShowPasswordSection(false);
      }
    } catch (error) {
      console.error('Failed to change password:', error);
      setSnackbar({
        open: true,
        message: error.response?.data?.message || 'Failed to change password',
        severity: 'error'
      });
    }
  };

  // Handler: Message Lawyer
  const handleMessageLawyer = () => {
    setSnackbar({ open: true, message: 'Opening chat with lawyer...', severity: 'info' });
  };

  // Handler: Unlink Lawyer
  const handleUnlinkLawyer = () => {
    const confirmed = window.confirm(
      `Are you sure you want to unlink ${linkedLawyer.name}? They will no longer have access to your cases.`
    );

    if (confirmed) {
      setLinkedLawyer(null);
      setProfileData(prev => ({ ...prev, linkedLawyers: 0 }));
      setSnackbar({ open: true, message: 'Lawyer Unlinked Successfully', severity: 'warning' });
    }
  };

  // Handler: Find Lawyer
  const handleFindLawyer = () => {
    setSnackbar({ open: true, message: 'Lawyer directory feature coming soon', severity: 'info' });
  };

  // Handler: Upload Document
  const handleUploadDocument = (docName = 'New Document') => {
    setSnackbar({ open: true, message: 'Uploading document...', severity: 'info' });

    // Simulate upload delay
    setTimeout(() => {
      const newDoc = {
        id: documents.length + 1,
        name: docName,
        type: 'Identity Proof',
        status: 'Pending',
        uploadedOn: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
      };
      setDocuments(prev => [...prev, newDoc]);
      setSnackbar({ open: true, message: `Document "${docName}" Uploaded Successfully!`, severity: 'success' });
    }, 1000);
  };

  // Handler: View Document
  const handleViewDocument = (docName) => {
    setSnackbar({ open: true, message: `Opening ${docName}...`, severity: 'info' });
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          My Profile
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Manage your personal details and legal identity
        </Typography>
      </Box>

      {/* Main Grid Layout */}
      <Grid container spacing={3}>
        {/* Left Column - Identity Card */}
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ borderRadius: 3, overflow: 'visible' }}>
            <Box
              sx={{
                background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                p: 3,
                color: 'white',
                position: 'relative'
              }}
            >
              <Typography variant="overline" sx={{ opacity: 0.9 }}>
                Citizen Legal Identity
              </Typography>
              <Typography variant="h6" fontWeight="600">
                ID Card
              </Typography>
            </Box>

            <CardContent sx={{ pt: 0, mt: -4 }}>
              {/* Avatar with Edit */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                <Badge
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  badgeContent={
                    <IconButton
                      size="small"
                      sx={{
                        bgcolor: 'primary.main',
                        color: 'white',
                        '&:hover': { bgcolor: 'primary.dark' }
                      }}
                    >
                      <CameraIcon fontSize="small" />
                    </IconButton>
                  }
                >
                  <Avatar
                    sx={{
                      width: 120,
                      height: 120,
                      bgcolor: 'primary.main',
                      fontSize: 48,
                      border: '4px solid white',
                      boxShadow: 3
                    }}
                  >
                    {profileData.name.charAt(0)}
                  </Avatar>
                </Badge>
              </Box>

              {/* Name & ID */}
              <Box sx={{ textAlign: 'center', mb: 2 }}>
                <Typography variant="h6" fontWeight="600">
                  {profileData.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace' }}>
                  ID: {profileData.civilianId}
                </Typography>
              </Box>

              {/* Verification Badge */}
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                <Chip
                  icon={<VerifiedIcon />}
                  label={`Aadhaar Verified (****${profileData.aadhaarLast4})`}
                  color="success"
                  sx={{ fontWeight: 600 }}
                />
              </Box>

              <Divider sx={{ my: 2 }} />

              {/* Quick Stats */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <GavelIcon color="primary" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      Active Cases
                    </Typography>
                  </Box>
                  <Chip label={profileData.activeCases} color="primary" size="small" />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <GavelIcon color="primary" fontSize="small" />
                    <Typography variant="body2" color="text.secondary">
                      Lawyers Linked
                    </Typography>
                  </Box>
                  <Chip label={profileData.linkedLawyers} color="primary" size="small" />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Details & Settings */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ borderRadius: 3 }}>
            {/* Tabs */}
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
            >
              <Tab label="Personal Details" />
              <Tab label="Legal Connections" />
              <Tab label="Documents" />
            </Tabs>

            {/* Tab 1: Personal Details */}
            {activeTab === 0 && (
              <Box sx={{ p: 3 }}>
                {loading ? (
                  <Box>
                    <Skeleton variant="rectangular" height={56} sx={{ mb: 2 }} />
                    <Grid container spacing={3}>
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <Grid item xs={12} md={6} key={i}>
                          <Skeleton variant="rectangular" height={56} />
                        </Grid>
                      ))}
                    </Grid>
                  </Box>
                ) : (
                  <>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                      <Typography variant="h6">Personal Information</Typography>
                      <Button
                        variant={isEditing ? 'contained' : 'outlined'}
                        startIcon={<EditIcon />}
                        onClick={handleEditToggle}
                      >
                        {isEditing ? 'Save' : 'Edit Profile'}
                      </Button>
                    </Box>

                    <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!isEditing}
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Date of Birth"
                      type="date"
                      value={profileData.dob}
                      onChange={(e) => setProfileData({ ...profileData, dob: e.target.value })}
                      InputLabelProps={{ shrink: true }}
                      disabled={!isEditing}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Gender"
                      select
                      value={profileData.gender}
                      onChange={(e) => setProfileData({ ...profileData, gender: e.target.value })}
                      SelectProps={{ native: true }}
                      disabled={!isEditing}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      disabled={!isEditing}
                      required
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!isEditing}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Permanent Address"
                      multiline
                      rows={3}
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      disabled={!isEditing}
                    />
                  </Grid>
                    </Grid>

                    {isEditing && (
                      <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                        <Button variant="contained" size="large" onClick={handleSaveChanges}>
                          Save Changes
                        </Button>
                        <Button variant="outlined" size="large" onClick={handleCancelEdit}>
                          Cancel
                        </Button>
                      </Box>
                    )}

                    <Divider sx={{ my: 4 }} />

                    {/* Password Change Section */}
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                        <Typography variant="h6">Security Settings</Typography>
                        <Button
                          variant="outlined"
                          startIcon={<LockIcon />}
                          onClick={() => setShowPasswordSection(!showPasswordSection)}
                        >
                          {showPasswordSection ? 'Cancel' : 'Change Password'}
                        </Button>
                      </Box>

                      {showPasswordSection && (
                        <Card variant="outlined" sx={{ p: 3 }}>
                          <Grid container spacing={3}>
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                type="password"
                                label="Current Password"
                                value={passwordData.currentPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                required
                              />
                            </Grid>
                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                type="password"
                                label="New Password"
                                value={passwordData.newPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                required
                                helperText="Minimum 6 characters"
                              />
                            </Grid>
                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                type="password"
                                label="Confirm New Password"
                                value={passwordData.confirmPassword}
                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                required
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <Button
                                variant="contained"
                                color="primary"
                                onClick={handleChangePassword}
                                startIcon={<LockIcon />}
                              >
                                Update Password
                              </Button>
                            </Grid>
                          </Grid>
                        </Card>
                      )}
                    </Box>
                  </>
                )}
              </Box>
            )}

            {/* Tab 2: Legal Connections */}
            {activeTab === 1 && (
              <Box sx={{ p: 3 }}>
                {linkedLawyer ? (
                  <Card variant="outlined" sx={{ mb: 3 }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                        <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                          {linkedLawyer.name.charAt(4)}
                        </Avatar>
                        <Box sx={{ flexGrow: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                            <Typography variant="h6">{linkedLawyer.name}</Typography>
                            <Chip label={linkedLawyer.status} color="success" size="small" />
                          </Box>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            Bar Council ID: {linkedLawyer.barId}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {linkedLawyer.phone} • {linkedLawyer.email}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                        <Button
                          variant="contained"
                          size="small"
                          startIcon={<MessageIcon />}
                          onClick={handleMessageLawyer}
                        >
                          Message
                        </Button>
                        <Button
                          variant="outlined"
                          size="small"
                          color="error"
                          startIcon={<UnlinkIcon />}
                          onClick={handleUnlinkLawyer}
                        >
                          Unlink
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                ) : (
                  <Box
                    sx={{
                      textAlign: 'center',
                      py: 6,
                      border: '2px dashed',
                      borderColor: 'divider',
                      borderRadius: 2
                    }}
                  >
                    <GavelIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                    <Typography variant="h6" gutterBottom>
                      No Lawyer Linked
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                      Connect with a lawyer to get legal assistance for your cases
                    </Typography>
                    <Button variant="contained" startIcon={<FindLawyerIcon />} onClick={handleFindLawyer}>
                      Find a Lawyer
                    </Button>
                  </Box>
                )}
              </Box>
            )}

            {/* Tab 3: Documents */}
            {activeTab === 2 && (
              <Box sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                  <Typography variant="h6">Uploaded Documents</Typography>
                  <Button variant="contained" startIcon={<UploadIcon />} onClick={handleUploadDocument}>
                    Upload New
                  </Button>
                </Box>

                <List>
                  {documents.map((doc) => (
                    <ListItem
                      key={doc.id}
                      sx={{
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 2,
                        mb: 2
                      }}
                    >
                      <DocumentIcon sx={{ mr: 2, color: 'primary.main' }} />
                      <ListItemText
                        primary={doc.name}
                        secondary={`${doc.type} • Uploaded on ${doc.uploadedOn}`}
                      />
                      <Chip
                        label={doc.status}
                        color={doc.status === 'Verified' ? 'success' : 'warning'}
                        size="small"
                        sx={{ mr: 2 }}
                      />
                      <ListItemSecondaryAction>
                        <IconButton edge="end" color="primary" onClick={() => handleViewDocument(doc.name)}>
                          <ViewIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                  ))}
                </List>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
