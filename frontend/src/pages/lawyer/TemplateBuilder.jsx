import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import {
  AutoAwesome as AIIcon,
  ContentCopy as CopyIcon,
  Download as DownloadIcon,
  Save as SaveIcon,
  Description as DocumentIcon
} from '@mui/icons-material';

const TemplateBuilder = () => {
  // Form State
  const [templateType, setTemplateType] = useState('');
  const [formData, setFormData] = useState({
    clientName: '',
    respondentName: '',
    courtName: '',
    caseNumber: '',
    grounds: '',
    address: '',
    fatherName: ''
  });

  // UI State
  const [generatedText, setGeneratedText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [digitalSignature, setDigitalSignature] = useState(false);

  // Template options
  const templates = [
    { value: 'bail', label: 'Bail Application' },
    { value: 'affidavit', label: 'Affidavit' },
    { value: 'vakalathnama', label: 'Vakalathnama' },
    { value: 'rent', label: 'Rent Agreement' },
    { value: 'petition', label: 'Writ Petition' }
  ];

  // Template generators
  const getSignatureBlock = (leftLabel, rightLabel, rightName) => {
    const currentDate = new Date().toLocaleDateString('en-IN');
    const place = formData.courtName ? formData.courtName.split(' ').pop() : '[City]';
    
    if (digitalSignature) {
      return `

DATED: ${currentDate}
PLACE: ${place}


(Digitally Signed)                                    (Digitally Signed)
${leftLabel}                                          ${rightLabel}
Date: ${currentDate}                                  ${rightName}
Time: ${new Date().toLocaleTimeString('en-IN')}`;
    } else {
      return `

DATED: ${currentDate}
PLACE: ${place}


_____________________________                         _____________________________
${leftLabel}                                          ${rightLabel}
(Sign & Seal)                                         (${rightName})`;
    }
  };

  const generateBailApplication = () => {
    return `IN THE COURT OF ${formData.courtName.toUpperCase() || '[COURT NAME]'}

CRIMINAL MISC. APPLICATION NO. ${formData.caseNumber || '[NUMBER/YEAR]'}

IN THE MATTER OF:

${formData.clientName.toUpperCase() || '[CLIENT NAME]'}
                                                                                                    ...APPLICANT
VERSUS

${formData.respondentName.toUpperCase() || '[RESPONDENT NAME]'}
                                                                                                    ...RESPONDENT

APPLICATION FOR ANTICIPATORY BAIL UNDER SECTION 438 CR.P.C.

TO,
THE HONOURABLE COURT

The humble petition of the Applicant above named most respectfully showeth:

1. That the Applicant is a law-abiding citizen and has deep roots in society with permanent residence at ${formData.address || '[Address]'}.

2. That the Applicant apprehends arrest in connection with the allegations made by the Respondent, which are false, frivolous, and motivated.

3. That the Applicant has not committed any offence and has been falsely implicated in this matter due to ${formData.grounds || '[grounds/reasons]'}.

4. That the Applicant is ready and willing to cooperate with the investigation and will make himself/herself available as and when required by the investigating agency.

5. That the Applicant undertakes not to misuse the liberty granted and will not tamper with evidence or influence witnesses.

6. That the Applicant has no criminal antecedents and is a responsible member of society.

PRAYER

In view of the facts and circumstances stated above, it is most respectfully prayed that this Hon'ble Court may be pleased to:

a) Grant anticipatory bail to the Applicant in the event of arrest;
b) Pass such other orders as this Hon'ble Court may deem fit in the interest of justice.

AND FOR THIS ACT OF KINDNESS, THE APPLICANT SHALL DUTY BOUND FOREVER PRAY.
${getSignatureBlock('ADVOCATE FOR APPLICANT', 'APPLICANT', formData.clientName || '[Client Name]')}`;
  };

  const generateAffidavit = () => {
    const currentDate = new Date();
    const day = currentDate.getDate();
    const month = currentDate.toLocaleDateString('en-IN', { month: 'long' });
    const year = currentDate.getFullYear();
    const place = formData.courtName ? formData.courtName.split(' ').pop() : '[City]';
    
    return `AFFIDAVIT

I, ${formData.clientName || '[Name]'}, son/daughter of ${formData.fatherName || '[Father\'s Name]'}, aged [Age] years, residing at ${formData.address || '[Address]'}, do hereby solemnly affirm and state on oath as under:

1. That I am the Deponent herein and am well acquainted with the facts and circumstances of the present case.

2. That I am a permanent resident of the above-mentioned address and am a law-abiding citizen of India.

3. That the facts stated herein are true and correct to the best of my knowledge, information, and belief, and nothing material has been concealed therefrom.

4. That ${formData.grounds || '[state the facts/grounds of the affidavit]'}.

5. That I am making this affidavit in support of my application/petition filed before the ${formData.courtName || '[Court Name]'} in ${formData.caseNumber || '[Case Number]'}.

6. That I undertake to produce any documents or evidence as may be required by the Hon'ble Court in support of the averments made herein.


${digitalSignature ? `(Digitally Signed)\nDEPONENT\n${formData.clientName || '[Name]'}\nDate: ${currentDate.toLocaleDateString('en-IN')}\nTime: ${currentDate.toLocaleTimeString('en-IN')}` : `_____________________________\nDEPONENT\n(${formData.clientName || '[Name]'})`}


VERIFICATION

Verified at ${place} on this ${day}th day of ${month}, ${year}, that the contents of paragraphs 1 to 6 of the above affidavit are true and correct to the best of my knowledge, information, and belief, and nothing material has been concealed therefrom.


${digitalSignature ? `(Digitally Signed)\nDEPONENT\n${formData.clientName || '[Name]'}\nDate: ${currentDate.toLocaleDateString('en-IN')}\nTime: ${currentDate.toLocaleTimeString('en-IN')}` : `_____________________________\nDEPONENT\n(${formData.clientName || '[Name]'})`}`;
  };

  const generateVakalathnama = () => {
    const currentDate = new Date();
    const day = currentDate.getDate();
    const month = currentDate.toLocaleDateString('en-IN', { month: 'long' });
    const year = currentDate.getFullYear();
    const place = formData.courtName ? formData.courtName.split(' ').pop() : '[City]';
    
    return `VAKALATHNAMA

I, ${formData.clientName || '[Client Name]'}, son/daughter of ${formData.fatherName || '[Father\'s Name]'}, aged [Age] years, residing at ${formData.address || '[Address]'}, do hereby appoint and authorize [Advocate Name], Advocate, enrolled with the Bar Council of [State], to appear, act, and plead on my behalf in ${formData.caseNumber || '[Case Number]'} pending before the ${formData.courtName || '[Court Name]'}.

The said Advocate is hereby authorized to:

1. File, present, and argue the case on my behalf;
2. File applications, petitions, and other documents as may be necessary;
3. Engage the services of a Senior Advocate if deemed necessary;
4. Appear for and represent me in all proceedings related to the said case;
5. Do all acts, deeds, and things necessary for the proper conduct of the case.

I hereby declare that I have not appointed any other Advocate to represent me in the said matter, and this Vakalathnama supersedes all previous authorizations, if any.

IN WITNESS WHEREOF, I have hereunto set my hand on this ${day}th day of ${month}, ${year}.

PLACE: ${place}
DATE: ${currentDate.toLocaleDateString('en-IN')}


${digitalSignature ? `(Digitally Signed)                                    (Digitally Signed)\nACCEPTED BY ADVOCATE                                  EXECUTED BY CLIENT\n[Advocate Name]                                       ${formData.clientName || '[Client Name]'}\nDate: ${currentDate.toLocaleDateString('en-IN')}\nTime: ${currentDate.toLocaleTimeString('en-IN')}` : `_____________________________                         _____________________________\nACCEPTED BY ADVOCATE                                  EXECUTED BY CLIENT\n(Sign & Seal)                                         (${formData.clientName || '[Client Name]'})\n[Advocate Name]\nEnrolment No.: [Number]`}`;
  };

  const generateRentAgreement = () => {
    const currentDate = new Date();
    const day = currentDate.getDate();
    const month = currentDate.toLocaleDateString('en-IN', { month: 'long' });
    const year = currentDate.getFullYear();
    
    return `RENT AGREEMENT

THIS AGREEMENT made on this ${day}th day of ${month}, ${year}

BETWEEN

${formData.clientName || '[Landlord Name]'}, son/daughter of ${formData.fatherName || '[Father\'s Name]'}, residing at ${formData.address || '[Address]'} (hereinafter referred to as "THE LANDLORD" which expression shall unless repugnant to the context or meaning thereof include his/her heirs, executors, administrators, and assigns) of the ONE PART

AND

${formData.respondentName || '[Tenant Name]'}, residing at [Tenant Address] (hereinafter referred to as "THE TENANT" which expression shall unless repugnant to the context or meaning thereof include his/her heirs, executors, administrators, and assigns) of the OTHER PART

WHEREAS the Landlord is the absolute owner of the property situated at ${formData.address || '[Property Address]'} (hereinafter referred to as "THE SAID PREMISES").

AND WHEREAS the Tenant has approached the Landlord for taking the Said Premises on rent and the Landlord has agreed to let out the Said Premises to the Tenant on the terms and conditions hereinafter appearing.

NOW THIS AGREEMENT WITNESSETH AS FOLLOWS:

1. TERM: The tenancy shall commence from [Start Date] and shall continue for a period of [Duration] months/years.

2. RENT: The monthly rent for the Said Premises shall be Rs. [Amount]/- (Rupees [Amount in words] only), payable on or before the [Date] of each month.

3. SECURITY DEPOSIT: The Tenant has paid a sum of Rs. [Amount]/- (Rupees [Amount in words] only) as security deposit, which shall be refunded at the time of vacating the premises after deducting any dues.

4. MAINTENANCE: The Tenant shall maintain the Said Premises in good condition and shall be responsible for minor repairs.

5. TERMINATION: Either party may terminate this agreement by giving [Notice Period] days' written notice to the other party.

IN WITNESS WHEREOF the parties have set their hands on the day, month, and year first above written.


${digitalSignature ? `(Digitally Signed)                                    (Digitally Signed)\nLANDLORD                                              TENANT\n${formData.clientName || '[Landlord Name]'}           ${formData.respondentName || '[Tenant Name]'}\nDate: ${currentDate.toLocaleDateString('en-IN')}\nTime: ${currentDate.toLocaleTimeString('en-IN')}` : `_____________________________                         _____________________________\nLANDLORD                                              TENANT\n(${formData.clientName || '[Landlord Name]'})         (${formData.respondentName || '[Tenant Name]'})`}


WITNESSES:

1. _____________________                              2. _____________________
   Name:                                                 Name:
   Address:                                              Address:`;
  };

  const generateWritPetition = () => {
    return `IN THE ${formData.courtName.toUpperCase() || 'HIGH COURT OF [STATE]'}

WRIT PETITION NO. ${formData.caseNumber || '[Number]/[Year]'}

IN THE MATTER OF:

${formData.clientName.toUpperCase() || '[PETITIONER NAME]'}
                                                                                                    ...PETITIONER
VERSUS

${formData.respondentName.toUpperCase() || '[RESPONDENT NAME]'}
                                                                                                    ...RESPONDENT

WRIT PETITION UNDER ARTICLE 226 OF THE CONSTITUTION OF INDIA

TO,
THE HONOURABLE CHIEF JUSTICE AND HIS COMPANION JUSTICES OF THE ${formData.courtName.toUpperCase() || 'HIGH COURT'}

The humble petition of the Petitioner above named most respectfully showeth:

1. That the Petitioner is a citizen of India and is aggrieved by the action/inaction of the Respondent, which is arbitrary, illegal, and violative of the fundamental rights guaranteed under the Constitution of India.

2. That the Petitioner has approached this Hon'ble Court seeking the following reliefs:
   a) Issue a Writ of Mandamus directing the Respondent to ${formData.grounds || '[state the relief sought]'};
   b) Declare the action of the Respondent as illegal, arbitrary, and unconstitutional;
   c) Grant such other reliefs as this Hon'ble Court may deem fit.

3. That the Petitioner has no alternative efficacious remedy available and hence has approached this Hon'ble Court under Article 226 of the Constitution of India.

4. That the cause of action arose on [Date] when ${formData.grounds || '[describe the cause of action]'}.

5. That this Hon'ble Court has territorial jurisdiction to entertain this petition as the cause of action arose within its jurisdiction.

PRAYER

In view of the facts and circumstances stated above, it is most respectfully prayed that this Hon'ble Court may be pleased to:

a) Issue appropriate Writ, Order, or Direction in the nature of Mandamus;
b) Pass such other orders as this Hon'ble Court may deem fit in the interest of justice.

AND FOR THIS ACT OF KINDNESS, THE PETITIONER SHALL DUTY BOUND FOREVER PRAY.
${getSignatureBlock('ADVOCATE FOR PETITIONER', 'PETITIONER', formData.clientName || '[Client Name]')}`;
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Generate document
  const handleGenerate = () => {
    if (!templateType) {
      setSnackbar({ open: true, message: 'Please select a template type', severity: 'error' });
      return;
    }

    if (!formData.clientName.trim()) {
      setSnackbar({ open: true, message: 'Client Name is required', severity: 'error' });
      return;
    }

    setIsGenerating(true);

    // Simulate AI processing
    setTimeout(() => {
      let text = '';
      switch (templateType) {
        case 'bail':
          text = generateBailApplication();
          break;
        case 'affidavit':
          text = generateAffidavit();
          break;
        case 'vakalathnama':
          text = generateVakalathnama();
          break;
        case 'rent':
          text = generateRentAgreement();
          break;
        case 'petition':
          text = generateWritPetition();
          break;
        default:
          text = 'Please select a valid template.';
      }
      setGeneratedText(text);
      setIsGenerating(false);
      setSnackbar({ open: true, message: 'Document generated successfully!', severity: 'success' });
    }, 1500);
  };

  // Copy to clipboard
  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setSnackbar({ open: true, message: 'Document copied to clipboard!', severity: 'success' });
  };

  // Download as text file
  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${templateType}_${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    setSnackbar({ open: true, message: 'Document downloaded!', severity: 'success' });
  };

  const handleSave = () => {
    setSnackbar({ open: true, message: 'Document saved to docket!', severity: 'success' });
  };

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <Box sx={{ bgcolor: 'white', borderBottom: '1px solid #e0e0e0', px: 4, py: 3 }}>
        <Box display="flex" alignItems="center" gap={1.5} mb={0.5}>
          <AIIcon sx={{ fontSize: 32, color: '#1976d2' }} />
          <Typography variant="h4" fontWeight="600">
            AI Template Builder
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary">
          Generate professional legal documents using AI-powered templates
        </Typography>
      </Box>

      {/* Main Grid Layout */}
      <Grid container sx={{ height: 'calc(100vh - 100px)' }}>
        {/* Left Column - Control Panel (30%) */}
        <Grid item xs={12} md={3.5} sx={{ borderRight: '1px solid #e0e0e0', bgcolor: 'white' }}>
          <Box sx={{ p: 3, height: '100%', overflow: 'auto' }}>
            <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 3 }}>
              Document Configuration
            </Typography>

            {/* Template Selector */}
            <TextField
              select
              fullWidth
              label="Select Document Template *"
              value={templateType}
              onChange={(e) => setTemplateType(e.target.value)}
              sx={{ mb: 3 }}
              size="small"
            >
              {templates.map((template) => (
                <MenuItem key={template.value} value={template.value}>
                  {template.label}
                </MenuItem>
              ))}
            </TextField>

            {/* Dynamic Form Fields */}
            {templateType && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <TextField
                  fullWidth
                  label="Client Name *"
                  value={formData.clientName}
                  onChange={(e) => handleInputChange('clientName', e.target.value)}
                  placeholder="Enter client's full name"
                  size="small"
                  required
                />

                {(templateType === 'bail' || templateType === 'rent' || templateType === 'petition') && (
                  <TextField
                    fullWidth
                    label="Respondent Name"
                    value={formData.respondentName}
                    onChange={(e) => handleInputChange('respondentName', e.target.value)}
                    placeholder="Enter respondent's name"
                    size="small"
                  />
                )}

                {(templateType === 'affidavit' || templateType === 'vakalathnama' || templateType === 'rent') && (
                  <TextField
                    fullWidth
                    label="Father's Name"
                    value={formData.fatherName}
                    onChange={(e) => handleInputChange('fatherName', e.target.value)}
                    placeholder="Enter father's name"
                    size="small"
                  />
                )}

                {templateType !== 'rent' && (
                  <TextField
                    fullWidth
                    label="Court Name"
                    value={formData.courtName}
                    onChange={(e) => handleInputChange('courtName', e.target.value)}
                    placeholder="e.g., High Court of Kerala"
                    size="small"
                  />
                )}

                {templateType !== 'rent' && (
                  <TextField
                    fullWidth
                    label="Case Number"
                    value={formData.caseNumber}
                    onChange={(e) => handleInputChange('caseNumber', e.target.value)}
                    placeholder="e.g., CRL.MC 1234/2026"
                    size="small"
                  />
                )}

                <TextField
                  fullWidth
                  label="Address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter full address"
                  multiline
                  rows={2}
                  size="small"
                />

                <TextField
                  fullWidth
                  label={templateType === 'bail' ? 'Grounds for Bail' : 'Reason/Grounds'}
                  value={formData.grounds}
                  onChange={(e) => handleInputChange('grounds', e.target.value)}
                  placeholder="Enter the grounds or reasons"
                  multiline
                  rows={3}
                  size="small"
                />
              </Box>
            )}

            {/* Digital Signature Toggle */}
            {templateType && (
              <Box sx={{ mt: 3, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={digitalSignature}
                      onChange={(e) => setDigitalSignature(e.target.checked)}
                      color="primary"
                    />
                  }
                  label={
                    <Box>
                      <Typography variant="body2" fontWeight="600">
                        Prepare for E-Filing
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Use digital signatures instead of physical signatures
                      </Typography>
                    </Box>
                  }
                />
              </Box>
            )}

            {/* Generate Button */}
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleGenerate}
              disabled={!templateType || isGenerating}
              startIcon={isGenerating ? <CircularProgress size={20} color="inherit" /> : <AIIcon />}
              sx={{ 
                mt: 4, 
                py: 1.5, 
                fontSize: '1rem', 
                fontWeight: 'bold',
                textTransform: 'none'
              }}
            >
              {isGenerating ? 'AI is drafting...' : 'Generate Draft'}
            </Button>
          </Box>
        </Grid>

        {/* Right Column - Document Preview (70%) */}
        <Grid item xs={12} md={8.5} sx={{ bgcolor: '#f5f5f5', p: 4, overflow: 'auto' }}>
          {/* Toolbar */}
          {generatedText && (
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              <Tooltip title="Copy Text">
                <IconButton onClick={handleCopy} size="small" sx={{ bgcolor: 'white', '&:hover': { bgcolor: '#f5f5f5' } }}>
                  <CopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Download PDF">
                <IconButton onClick={handleDownload} size="small" sx={{ bgcolor: 'white', '&:hover': { bgcolor: '#f5f5f5' } }}>
                  <DownloadIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Save to Docket">
                <IconButton onClick={handleSave} size="small" sx={{ bgcolor: 'white', '&:hover': { bgcolor: '#f5f5f5' } }}>
                  <SaveIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          )}

          {/* A4 Paper Preview */}
          <Paper 
            elevation={3} 
            sx={{ 
              width: '100%',
              maxWidth: '210mm',
              minHeight: '297mm',
              mx: 'auto',
              p: '20mm',
              bgcolor: 'white',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            }}
          >
            {/* Empty State */}
            {!generatedText && !isGenerating && (
              <Box 
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  minHeight: '257mm',
                  color: 'text.secondary'
                }}
              >
                <DocumentIcon sx={{ fontSize: 80, mb: 2, opacity: 0.2, color: '#bdbdbd' }} />
                <Typography variant="h6" gutterBottom color="text.secondary">
                  Select a template to begin
                </Typography>
                <Typography variant="body2" textAlign="center" color="text.secondary">
                  Choose a document type from the left panel,
                  <br />
                  fill in the details, and click "Generate Draft".
                </Typography>
              </Box>
            )}

            {/* Loading State */}
            {isGenerating && (
              <Box 
                sx={{ 
                  display: 'flex', 
                  flexDirection: 'column',
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  minHeight: '257mm'
                }}
              >
                <CircularProgress size={60} sx={{ mb: 3 }} />
                <Typography variant="h6" color="primary">
                  AI is drafting...
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Please wait while we generate your document
                </Typography>
              </Box>
            )}

            {/* Generated Document */}
            {generatedText && !isGenerating && (
              <Box 
                sx={{ 
                  fontFamily: '"Times New Roman", Times, serif',
                  fontSize: '12pt',
                  lineHeight: 1.8,
                  whiteSpace: 'pre-wrap',
                  color: '#000'
                }}
              >
                {generatedText}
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
};

export default TemplateBuilder;
