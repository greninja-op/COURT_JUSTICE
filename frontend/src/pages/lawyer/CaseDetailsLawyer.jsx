import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Chip,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  TextField,
  Divider
} from '@mui/material';
import {
  ArrowBack as BackIcon,
  Upload as UploadIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Description as DescriptionIcon,
  Gavel as GavelIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  LocationOn as LocationIcon,
  Notes as NotesIcon
} from '@mui/icons-material';

// Tab Panel Component
function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const CaseDetailsLawyer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState(0);
  const [privateNotes, setPrivateNotes] = useState(
    "Client mentioned he has an alibi for the incident date. Need to collect witness statements from the workplace. Medical records show client was hospitalized on the date of alleged incident."
  );

  // Mock case data based on ID
  const mockCases = {
    1: {
      title: "Amit Kumar vs State of Kerala",
      cnr: "KLHC010012342025",
      status: "Admission",
      client: "Amit Kumar",
      clientContact: "+91 98765 43210",
      clientAddress: "123 MG Road, Kochi, Kerala",
      opponent: "State of Kerala",
      opposingCounsel: "Public Prosecutor, Kerala High Court",
      acts: "IPC Section 379, 411",
      filingDate: "January 25, 2026",
      policeStation: "Palarivattom PS",
      caseType: "Writ Petition (Civil)",
      documents: [
        { name: "Main Bail Petition.pdf", uploadDate: "Jan 20, 2026", type: "Petition" },
        { name: "Medical Certificate.pdf", uploadDate: "Jan 22, 2026", type: "Evidence" },
        { name: "Vakalathnama.pdf", uploadDate: "Jan 20, 2026", type: "Authorization" }
      ],
      orders: [
        { name: "Interim Bail Granted.pdf", date: "Jan 25, 2026", description: "Court granted interim bail with conditions" },
        { name: "Notice to Respondent.pdf", date: "Jan 21, 2026", description: "Notice issued to State" }
      ]
    },
    2: {
      title: "Priya Raj vs Circle Inspector, Kochi",
      cnr: "KLHC010056782025",
      status: "Hearing",
      client: "Priya Raj",
      clientContact: "+91 98765 12345",
      clientAddress: "456 Park Street, Ernakulam, Kerala",
      opponent: "Circle Inspector, Kochi",
      opposingCounsel: "Public Prosecutor",
      acts: "NDPS Act Section 20(b)(ii)(C)",
      filingDate: "January 28, 2026",
      policeStation: "Ernakulam Central PS",
      caseType: "Bail Application",
      documents: [
        { name: "Bail Application.pdf", uploadDate: "Jan 28, 2026", type: "Petition" },
        { name: "Character Certificate.pdf", uploadDate: "Jan 29, 2026", type: "Evidence" },
        { name: "Surety Bond.pdf", uploadDate: "Feb 01, 2026", type: "Document" }
      ],
      orders: [
        { name: "Hearing Notice.pdf", date: "Feb 05, 2026", description: "Next hearing scheduled for Feb 15" },
        { name: "Objections Filed.pdf", date: "Feb 01, 2026", description: "Public Prosecutor filed objections" }
      ]
    },
    3: {
      title: "Green Earth NGO vs Industrial Corp Ltd",
      cnr: "KLHC010099882024",
      status: "Evidence",
      client: "Green Earth NGO",
      clientContact: "+91 98765 99999",
      clientAddress: "789 Environmental Plaza, Kochi, Kerala",
      opponent: "Industrial Corp Ltd",
      opposingCounsel: "Adv. Ramesh Menon",
      acts: "Environment Protection Act 1986, Water Act 1974",
      filingDate: "November 15, 2024",
      policeStation: "N/A",
      caseType: "Public Interest Litigation",
      documents: [
        { name: "PIL Petition.pdf", uploadDate: "Nov 15, 2024", type: "Petition" },
        { name: "Environmental Report.pdf", uploadDate: "Dec 10, 2024", type: "Evidence" },
        { name: "Expert Testimony.pdf", uploadDate: "Jan 20, 2026", type: "Evidence" }
      ],
      orders: [
        { name: "Site Inspection Order.pdf", date: "Dec 05, 2024", description: "Court ordered site inspection" },
        { name: "Interim Injunction.pdf", date: "Nov 20, 2024", description: "Temporary injunction granted" }
      ]
    },
    4: {
      title: "Sarah Thomas vs Mathew Thomas",
      cnr: "KLHC010044332024",
      status: "Verdict Reserved",
      client: "Sarah Thomas",
      clientContact: "+91 98765 67890",
      clientAddress: "321 Church Road, Thrissur, Kerala",
      opponent: "Mathew Thomas",
      opposingCounsel: "Adv. John Varghese",
      acts: "Hindu Marriage Act Section 13(1)(ia)",
      filingDate: "March 10, 2024",
      policeStation: "N/A",
      caseType: "Divorce Petition",
      documents: [
        { name: "Divorce Petition.pdf", uploadDate: "Mar 10, 2024", type: "Petition" },
        { name: "Marriage Certificate.pdf", uploadDate: "Mar 10, 2024", type: "Document" },
        { name: "Evidence Affidavit.pdf", uploadDate: "Sep 05, 2025", type: "Evidence" }
      ],
      orders: [
        { name: "Verdict Reserved Order.pdf", date: "Jan 15, 2026", description: "Court reserved verdict after final arguments" },
        { name: "Evidence Completion Order.pdf", date: "Dec 20, 2025", description: "Evidence stage completed" }
      ]
    }
  };

  const caseData = mockCases[id] || mockCases[1];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Admission': return 'info';
      case 'Hearing': return 'primary';
      case 'Evidence': return 'secondary';
      case 'Verdict Reserved': return 'warning';
      default: return 'default';
    }
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#f8fafc', minHeight: '100vh' }}>
      {/* Back Button */}
      <Button 
        startIcon={<BackIcon />} 
        onClick={() => navigate('/lawyer/docket')}
        sx={{ mb: 2 }}
      >
        Back to Docket
      </Button>

      {/* Header Section */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
        <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
          <Box>
            <Typography variant="h4" fontWeight="bold" color="primary.main" gutterBottom>
              {caseData.title}
            </Typography>
            <Box display="flex" gap={2} alignItems="center">
              <Typography variant="body2" color="text.secondary" fontFamily="monospace">
                CNR: {caseData.cnr}
              </Typography>
              <Chip 
                label={caseData.status} 
                color={getStatusColor(caseData.status)}
                sx={{ fontWeight: 'bold' }}
              />
            </Box>
          </Box>
          <Button 
            variant="contained" 
            startIcon={<UploadIcon />}
            sx={{ borderRadius: 2 }}
          >
            Upload Document
          </Button>
        </Box>
      </Paper>

      {/* Navigation Tabs */}
      <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }}>
        <Tabs 
          value={currentTab} 
          onChange={(e, newValue) => setCurrentTab(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
        >
          <Tab label="Overview" icon={<DescriptionIcon />} iconPosition="start" />
          <Tab label="Case Documents" icon={<DescriptionIcon />} iconPosition="start" />
          <Tab label="Court Orders" icon={<GavelIcon />} iconPosition="start" />
          <Tab label="Private Notes" icon={<NotesIcon />} iconPosition="start" />
        </Tabs>

        {/* Tab 1: Overview */}
        <TabPanel value={currentTab} index={0}>
          <Grid container spacing={3} sx={{ px: 2 }}>
            {/* Client Details Card */}
            <Grid item xs={12} md={6}>
              <Card elevation={2}>
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <PersonIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold">
                      Client Details
                    </Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Name</Typography>
                      <Typography variant="body1" fontWeight="medium">{caseData.client}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Contact</Typography>
                      <Typography variant="body1">{caseData.clientContact}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Address</Typography>
                      <Typography variant="body1">{caseData.clientAddress}</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Opposing Party Card */}
            <Grid item xs={12} md={6}>
              <Card elevation={2}>
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <BusinessIcon color="error" />
                    <Typography variant="h6" fontWeight="bold">
                      Opposing Party
                    </Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Respondent</Typography>
                      <Typography variant="body1" fontWeight="medium">{caseData.opponent}</Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="text.secondary">Opposing Counsel</Typography>
                      <Typography variant="body1">{caseData.opposingCounsel}</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Case Information Card */}
            <Grid item xs={12}>
              <Card elevation={2}>
                <CardContent>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <GavelIcon color="primary" />
                    <Typography variant="h6" fontWeight="bold">
                      Case Information
                    </Typography>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={4}>
                      <Typography variant="caption" color="text.secondary">Acts & Sections</Typography>
                      <Typography variant="body1" fontWeight="medium">{caseData.acts}</Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography variant="caption" color="text.secondary">Case Type</Typography>
                      <Typography variant="body1" fontWeight="medium">{caseData.caseType}</Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <Typography variant="caption" color="text.secondary">Filing Date</Typography>
                      <Typography variant="body1" fontWeight="medium">{caseData.filingDate}</Typography>
                    </Grid>
                    {caseData.policeStation !== 'N/A' && (
                      <Grid item xs={12} md={4}>
                        <Typography variant="caption" color="text.secondary">Police Station</Typography>
                        <Typography variant="body1" fontWeight="medium">{caseData.policeStation}</Typography>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </TabPanel>

        {/* Tab 2: Case Documents */}
        <TabPanel value={currentTab} index={1}>
          <Box sx={{ px: 2 }}>
            <TableContainer component={Paper} elevation={2}>
              <Table>
                <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                  <TableRow>
                    <TableCell><strong>Document Name</strong></TableCell>
                    <TableCell><strong>Type</strong></TableCell>
                    <TableCell><strong>Upload Date</strong></TableCell>
                    <TableCell align="center"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {caseData.documents.map((doc, index) => (
                    <TableRow key={index} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <DescriptionIcon color="primary" fontSize="small" />
                          <Typography variant="body2">{doc.name}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip label={doc.type} size="small" variant="outlined" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {doc.uploadDate}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Document">
                          <IconButton color="primary" size="small">
                            <ViewIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download">
                          <IconButton color="default" size="small">
                            <DownloadIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </TabPanel>

        {/* Tab 3: Court Orders */}
        <TabPanel value={currentTab} index={2}>
          <Box sx={{ px: 2 }}>
            <TableContainer component={Paper} elevation={2}>
              <Table>
                <TableHead sx={{ bgcolor: '#f1f5f9' }}>
                  <TableRow>
                    <TableCell><strong>Order Name</strong></TableCell>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Description</strong></TableCell>
                    <TableCell align="center"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {caseData.orders.map((order, index) => (
                    <TableRow key={index} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1}>
                          <GavelIcon color="secondary" fontSize="small" />
                          <Typography variant="body2" fontWeight="medium">
                            {order.name}
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {order.date}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {order.description}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Tooltip title="View Order">
                          <IconButton color="primary" size="small">
                            <ViewIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download">
                          <IconButton color="default" size="small">
                            <DownloadIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </TabPanel>

        {/* Tab 4: Private Notes */}
        <TabPanel value={currentTab} index={3}>
          <Box sx={{ px: 2 }}>
            <Card elevation={2}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={2}>
                  <NotesIcon color="primary" />
                  <Typography variant="h6" fontWeight="bold">
                    Strategy & Private Notes
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  These notes are private and only visible to you. Use this space to document case strategy, important observations, and action items.
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={12}
                  value={privateNotes}
                  onChange={(e) => setPrivateNotes(e.target.value)}
                  placeholder="Enter your private notes here..."
                  variant="outlined"
                  sx={{ 
                    '& .MuiOutlinedInput-root': {
                      bgcolor: '#fafafa'
                    }
                  }}
                />
                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <Button variant="contained">
                    Save Notes
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </TabPanel>
      </Paper>
    </Box>
  );
};

export default CaseDetailsLawyer;
