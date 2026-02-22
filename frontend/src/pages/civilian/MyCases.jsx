import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Tooltip,
  InputAdornment,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider
} from '@mui/material';
import {
  Search as SearchIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Gavel as GavelIcon,
  Close as CloseIcon,
  CalendarToday as CalendarIcon,
  Person as PersonIcon,
  Info as InfoIcon
} from '@mui/icons-material';

export default function MyCases() {
  // --- STATE ---
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [openModal, setOpenModal] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);

  // --- MOCK DATABASE ---
  const [cases] = useState([
    {
      id: 1,
      cnr: 'KLHC010012342025',
      title: 'Land Boundary Dispute',
      type: 'Civil Suit',
      respondent: 'Ravi Menon',
      filingDate: '2025-12-10',
      status: 'Active',
      nextHearing: 'Feb 12, 2026'
    },
    {
      id: 2,
      cnr: 'KLHC010056782026',
      title: 'Defective Laptop Refund',
      type: 'Consumer Complaint',
      respondent: 'XYZ Electronics Ltd.',
      filingDate: '2026-01-15',
      status: 'Pending',
      nextHearing: 'Admission Hearing'
    },
    {
      id: 3,
      cnr: 'KLHC010099882024',
      title: 'Traffic Signal Violation',
      type: 'Motor Vehicle Act',
      respondent: 'State of Kerala',
      filingDate: '2024-11-05',
      status: 'Closed',
      nextHearing: 'N/A'
    }
  ]);

  // --- FILTER LOGIC ---
  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.respondent.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.cnr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || c.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // --- HELPER FOR COLORS ---
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'Closed':
        return 'default';
      case 'Pending':
        return 'warning';
      default:
        return 'primary';
    }
  };

  // --- FORMAT DATE ---
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // --- HANDLERS ---
  const handleOpenModal = (caseData) => {
    setSelectedCase(caseData);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedCase(null);
  };

  const handleDownloadOrder = (cnr) => {
    alert(`Downloading order for case: ${cnr}`);
    // In production: trigger actual download
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <GavelIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
          <Box>
            <Typography variant="h4" fontWeight="600">
              My Cases
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Track the status of your legal petitions
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Search & Filter Bar */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search by Respondent Name or CNR Number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                )
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'background.paper'
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Filter by Status</InputLabel>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                label="Filter by Status"
              >
                <MenuItem value="All">All Cases</MenuItem>
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Closed">Closed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Main Data Table */}
      <TableContainer component={Paper} elevation={3}>
        <Table sx={{ minWidth: 1000 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                CNR Number
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                Case Details
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                Respondent
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                Filing Date
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                Current Status
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>
                Next Hearing
              </TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }} align="center">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCases.length > 0 ? (
              filteredCases.map((caseItem) => (
                <TableRow
                  key={caseItem.id}
                  hover
                  sx={{
                    '&:hover': { bgcolor: 'action.hover' },
                    transition: 'background-color 0.2s'
                  }}
                >
                  {/* CNR Number */}
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: 'monospace',
                        fontWeight: 600,
                        color: 'primary.main',
                        fontSize: '0.9rem'
                      }}
                    >
                      {caseItem.cnr}
                    </Typography>
                  </TableCell>

                  {/* Case Details */}
                  <TableCell>
                    <Typography variant="body2" fontWeight="600" gutterBottom>
                      {caseItem.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {caseItem.type}
                    </Typography>
                  </TableCell>

                  {/* Respondent */}
                  <TableCell>
                    <Typography variant="body2">
                      {caseItem.respondent}
                    </Typography>
                  </TableCell>

                  {/* Filing Date */}
                  <TableCell>
                    <Typography variant="body2">
                      {formatDate(caseItem.filingDate)}
                    </Typography>
                  </TableCell>

                  {/* Current Status */}
                  <TableCell>
                    <Chip
                      label={caseItem.status}
                      color={getStatusColor(caseItem.status)}
                      size="small"
                      sx={{ fontWeight: 600 }}
                    />
                  </TableCell>

                  {/* Next Hearing */}
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{
                        color: caseItem.nextHearing === 'N/A' ? 'text.secondary' : 'text.primary',
                        fontWeight: caseItem.nextHearing === 'N/A' ? 400 : 600
                      }}
                    >
                      {caseItem.nextHearing}
                    </Typography>
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="center">
                    <Tooltip title="View Details" arrow>
                      <IconButton
                        color="primary"
                        size="small"
                        onClick={() => handleOpenModal(caseItem)}
                        sx={{ mr: 1 }}
                      >
                        <ViewIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download Order" arrow>
                      <IconButton
                        color="secondary"
                        size="small"
                        onClick={() => handleDownloadOrder(caseItem.cnr)}
                      >
                        <DownloadIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              // Empty State
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                  <Box>
                    <GavelIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" gutterBottom>
                      No cases found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {searchTerm || filterStatus !== 'All'
                        ? 'Try adjusting your search or filter criteria'
                        : 'You have not filed any cases yet'}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Results Summary */}
      {filteredCases.length > 0 && (
        <Box sx={{ mt: 2, textAlign: 'right' }}>
          <Typography variant="body2" color="text.secondary">
            Showing {filteredCases.length} of {cases.length} case(s)
          </Typography>
        </Box>
      )}

      {/* Case Details Modal */}
      <Dialog
        open={openModal}
        onClose={handleCloseModal}
        maxWidth="md"
        fullWidth
        PaperProps={{
          elevation: 8,
          sx: { borderRadius: 2 }
        }}
      >
        {selectedCase && (
          <>
            {/* Modal Header */}
            <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white', pb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                  <Typography variant="h5" fontWeight="600" gutterBottom>
                    {selectedCase.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: 'monospace',
                      bgcolor: 'rgba(255,255,255,0.2)',
                      display: 'inline-block',
                      px: 1.5,
                      py: 0.5,
                      borderRadius: 1
                    }}
                  >
                    CNR: {selectedCase.cnr}
                  </Typography>
                </Box>
                <IconButton
                  onClick={handleCloseModal}
                  sx={{ color: 'white' }}
                  size="small"
                >
                  <CloseIcon />
                </IconButton>
              </Box>
            </DialogTitle>

            {/* Modal Body */}
            <DialogContent sx={{ pt: 3, pb: 2 }}>
              {/* Summary Grid */}
              <Paper elevation={0} sx={{ p: 3, bgcolor: 'grey.50', mb: 3 }}>
                <Typography variant="subtitle1" fontWeight="600" gutterBottom sx={{ mb: 2 }}>
                  Case Summary
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <CalendarIcon sx={{ color: 'primary.main', mr: 1.5, fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Filing Date
                        </Typography>
                        <Typography variant="body2" fontWeight="600">
                          {formatDate(selectedCase.filingDate)}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <CalendarIcon sx={{ color: 'secondary.main', mr: 1.5, fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Next Hearing
                        </Typography>
                        <Typography variant="body2" fontWeight="600">
                          {selectedCase.nextHearing}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <PersonIcon sx={{ color: 'info.main', mr: 1.5, fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Respondent
                        </Typography>
                        <Typography variant="body2" fontWeight="600">
                          {selectedCase.respondent}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <InfoIcon sx={{ color: 'success.main', mr: 1.5, fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Case Status
                        </Typography>
                        <Chip
                          label={selectedCase.status}
                          color={getStatusColor(selectedCase.status)}
                          size="small"
                          sx={{ fontWeight: 600, mt: 0.5 }}
                        />
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }} />
                    <Typography variant="caption" color="text.secondary" display="block">
                      Case Type
                    </Typography>
                    <Typography variant="body2" fontWeight="600">
                      {selectedCase.type}
                    </Typography>
                  </Grid>
                </Grid>
              </Paper>

              {/* Timeline / Latest Update Section */}
              <Paper elevation={0} sx={{ p: 3, bgcolor: 'info.lighter', border: '1px solid', borderColor: 'info.light' }}>
                <Typography variant="subtitle1" fontWeight="600" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                  <InfoIcon sx={{ mr: 1, fontSize: 20 }} />
                  Latest Update
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {selectedCase.status === 'Active' && 'Notice has been issued to the respondent. Awaiting response.'}
                  {selectedCase.status === 'Pending' && 'Your petition is under review by the court registry. Admission hearing will be scheduled soon.'}
                  {selectedCase.status === 'Closed' && 'Case has been closed. Final order has been issued and is available for download.'}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  Last updated: {formatDate(selectedCase.filingDate)}
                </Typography>
              </Paper>
            </DialogContent>

            {/* Modal Footer */}
            <DialogActions sx={{ px: 3, pb: 3 }}>
              <Button
                variant="outlined"
                onClick={() => handleDownloadOrder(selectedCase.cnr)}
                startIcon={<DownloadIcon />}
                sx={{ mr: 1 }}
              >
                Download Order
              </Button>
              <Button
                variant="contained"
                onClick={handleCloseModal}
                sx={{ px: 4 }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
}
