import { useState } from 'react';
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  CloudUpload as UploadIcon,
  Description as DocumentIcon,
  Person as PersonIcon
} from '@mui/icons-material';

export default function FileCase() {
  // --- STATE ---
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [filingRef, setFilingRef] = useState('');

  const [formData, setFormData] = useState({
    respondentName: '',
    respondentAddress: '',
    respondentPhone: '',
    relationship: 'Other',
    caseType: 'Civil Dispute',
    caseTitle: '',
    petitionFile: null,
    evidenceFile: null
  });

  // --- HANDLERS ---
  const handleChange = (field) => (event) => {
    setFormData({ ...formData, [field]: event.target.value });
  };

  const handleFileChange = (e, type) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, [type]: e.target.files[0].name });
    }
  };

  const handleSubmit = () => {
    // Validation
    if (!formData.respondentName || !formData.caseTitle || !formData.petitionFile) {
      alert('Please fill in all required fields and upload the Main Petition.');
      return;
    }

    setLoading(true);
    // Simulate API Submission
    setTimeout(() => {
      const refNumber = `CIV-2026-${Math.floor(Math.random() * 9000) + 1000}`;
      setFilingRef(refNumber);
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  // --- SUCCESS SCREEN ---
  if (success) {
    return (
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Paper elevation={3} sx={{ p: 4, textAlign: 'center' }}>
          <CheckCircleIcon sx={{ fontSize: 80, color: '#2e7d32', mb: 2 }} />
          <Typography variant="h4" fontWeight="600" gutterBottom>
            Case Filed Successfully!
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Your petition has been submitted to the court registry.
          </Typography>
          
          <Paper elevation={0} sx={{ p: 3, bgcolor: '#e8f5e9', mb: 3 }}>
            <Typography variant="overline" color="text.secondary">
              Filing Reference Number
            </Typography>
            <Typography variant="h5" fontWeight="600" color="primary.main">
              {filingRef}
            </Typography>
          </Paper>

          <Alert severity="info" sx={{ mb: 3, textAlign: 'left' }}>
            You will receive a confirmation email shortly. The court will review your petition within 3-5 business days.
          </Alert>

          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={() => window.location.href = '/civilian/my-cases'}
          >
            View My Cases
          </Button>
        </Paper>
      </Container>
    );
  }

  // --- MAIN FORM (WIDE 2-COLUMN LAYOUT) ---
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          File New Case
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Fast Track Filing
        </Typography>
      </Box>

      {/* Identity Banner - Full Width */}
      <Alert 
        icon={<PersonIcon />} 
        severity="info" 
        sx={{ mb: 4, fontWeight: 500 }}
      >
        You are filing this petition as: <strong>Arun Kumar</strong> (ID: CIV-9988)
      </Alert>

      {/* Main Form Grid - 2 Columns */}
      <Grid container spacing={3}>
        {/* LEFT COLUMN - Respondent Details */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight="600" gutterBottom color="primary.main">
                1. Respondent Details
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Information about the opposing party
              </Typography>

              <TextField
                fullWidth
                required
                label="Respondent Name"
                placeholder="Who are you filing against?"
                value={formData.respondentName}
                onChange={handleChange('respondentName')}
                sx={{ mb: 3 }}
              />

              <TextField
                fullWidth
                required
                multiline
                rows={4}
                label="Respondent Address"
                placeholder="Enter the respondent's complete address"
                value={formData.respondentAddress}
                onChange={handleChange('respondentAddress')}
                sx={{ mb: 3 }}
              />

              <TextField
                fullWidth
                label="Phone Number (Optional)"
                placeholder="Contact number if available"
                value={formData.respondentPhone}
                onChange={handleChange('respondentPhone')}
                sx={{ mb: 3 }}
              />

              <FormControl fullWidth>
                <InputLabel>Relationship</InputLabel>
                <Select
                  value={formData.relationship}
                  onChange={handleChange('relationship')}
                  label="Relationship"
                >
                  <MenuItem value="Family Member">Family Member</MenuItem>
                  <MenuItem value="Neighbor">Neighbor</MenuItem>
                  <MenuItem value="Business Partner">Business Partner</MenuItem>
                  <MenuItem value="Employer">Employer</MenuItem>
                  <MenuItem value="Service Provider">Service Provider</MenuItem>
                  <MenuItem value="Government Entity">Government Entity</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>

        {/* RIGHT COLUMN - Case & Documents */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ height: '100%' }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" fontWeight="600" gutterBottom color="primary.main">
                2. Case & Documents
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Case details and required documents
              </Typography>

              {/* Case Details */}
              <FormControl fullWidth required sx={{ mb: 3 }}>
                <InputLabel>Case Category</InputLabel>
                <Select
                  value={formData.caseType}
                  onChange={handleChange('caseType')}
                  label="Case Category"
                >
                  <MenuItem value="Civil Dispute">Civil Dispute</MenuItem>
                  <MenuItem value="Property Dispute">Property Dispute</MenuItem>
                  <MenuItem value="Divorce">Divorce</MenuItem>
                  <MenuItem value="Motor Accident">Motor Accident</MenuItem>
                  <MenuItem value="Consumer Complaint">Consumer Complaint</MenuItem>
                  <MenuItem value="Criminal">Criminal</MenuItem>
                  <MenuItem value="Family">Family</MenuItem>
                  <MenuItem value="Labour">Labour</MenuItem>
                </Select>
              </FormControl>

              <TextField
                fullWidth
                required
                label="Case Title"
                placeholder="e.g., Property dispute regarding ancestral land"
                value={formData.caseTitle}
                onChange={handleChange('caseTitle')}
                sx={{ mb: 4 }}
              />

              {/* Zone A: Main Petition (Mandatory) */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                  Main Petition (PDF) <span style={{ color: '#d32f2f' }}>*</span>
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5 }}>
                  Upload your signed legal petition document
                </Typography>
                
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    border: '2px dashed #1976d2',
                    borderRadius: 2,
                    textAlign: 'center',
                    bgcolor: '#e3f2fd',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': { bgcolor: '#bbdefb', borderColor: '#1565c0' }
                  }}
                >
                  <input
                    accept="application/pdf"
                    style={{ display: 'none' }}
                    id="petition-upload"
                    type="file"
                    onChange={(e) => handleFileChange(e, 'petitionFile')}
                  />
                  <label htmlFor="petition-upload" style={{ cursor: 'pointer', width: '100%', display: 'block' }}>
                    {formData.petitionFile ? (
                      <Box>
                        <CheckCircleIcon sx={{ fontSize: 48, color: '#2e7d32', mb: 1 }} />
                        <Typography variant="body1" fontWeight="600" color="success.main">
                          ✓ {formData.petitionFile}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Click to change file
                        </Typography>
                      </Box>
                    ) : (
                      <Box>
                        <UploadIcon sx={{ fontSize: 48, color: '#1976d2', mb: 1 }} />
                        <Typography variant="body1" fontWeight="600" color="primary.main" gutterBottom>
                          Click to Upload Petition
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          PDF format only
                        </Typography>
                      </Box>
                    )}
                  </label>
                </Paper>
              </Box>

              {/* Zone B: Supporting Evidence (Optional) */}
              <Box>
                <Typography variant="subtitle1" fontWeight="600" gutterBottom>
                  Supporting Evidence <span style={{ color: '#757575', fontWeight: 400 }}>(Optional)</span>
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1.5 }}>
                  Photos, documents, or other supporting materials
                </Typography>
                
                <Paper
                  elevation={0}
                  sx={{
                    p: 2.5,
                    border: '1px dashed #bdbdbd',
                    borderRadius: 2,
                    textAlign: 'center',
                    bgcolor: '#fafafa',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': { bgcolor: '#f5f5f5', borderColor: '#757575' }
                  }}
                >
                  <input
                    accept="image/*,.pdf,.doc,.docx"
                    style={{ display: 'none' }}
                    id="evidence-upload"
                    type="file"
                    onChange={(e) => handleFileChange(e, 'evidenceFile')}
                  />
                  <label htmlFor="evidence-upload" style={{ cursor: 'pointer', width: '100%', display: 'block' }}>
                    {formData.evidenceFile ? (
                      <Box>
                        <DocumentIcon sx={{ fontSize: 40, color: '#1976d2', mb: 1 }} />
                        <Typography variant="body2" fontWeight="600" color="primary.main">
                          ✓ {formData.evidenceFile}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Click to change file
                        </Typography>
                      </Box>
                    ) : (
                      <Box>
                        <DocumentIcon sx={{ fontSize: 40, color: '#757575', mb: 1 }} />
                        <Typography variant="body2" fontWeight="600" gutterBottom>
                          Click to Browse
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Images, PDF, Word documents
                        </Typography>
                      </Box>
                    )}
                  </label>
                </Paper>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Footer Action - Submit Button */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          size="large"
          onClick={handleSubmit}
          disabled={loading || !formData.respondentName || !formData.caseTitle || !formData.petitionFile}
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
          sx={{ 
            px: 6, 
            py: 1.5, 
            fontSize: '1.1rem', 
            fontWeight: 600,
            minWidth: 280
          }}
        >
          {loading ? 'Submitting...' : 'Submit Case Petition'}
        </Button>
      </Box>
    </Container>
  );
}
