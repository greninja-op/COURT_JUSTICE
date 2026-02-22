import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  MenuItem,
  Grid,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import {
  Search,
  FilterList,
  Add as AddIcon,
  Visibility as ViewIcon,
  Gavel as GavelIcon,
  History as HistoryIcon,
  Close as CloseIcon,
  Description as DescriptionIcon,
  CalendarToday as CalendarIcon,
  LocationOn as LocationIcon,
  Gavel as ActsIcon
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const MyDocket = () => {
  const navigate = useNavigate();

  // --- "BACKEND" MOCK DATA ---
  const [cases, setCases] = useState([
    {
      id: 1,
      cnr: "KLHC010012342025",
      client: "Amit Kumar",
      type: "Writ Petition (Civil)",
      opponent: "State of Kerala",
      nextHearing: "2026-02-12",
      stage: "Admission",
      status: "Active",
      priority: "High",
      acts: "IPC Section 379, 411",
      filingDate: "2026-01-25",
      policeStation: "Palarivattom PS",
      history: [
        { date: "2026-02-12", event: "Hearing scheduled", status: "upcoming" },
        { date: "2026-02-01", event: "Counter filed by Respondent", status: "completed" },
        { date: "2026-01-25", event: "Case Filed", status: "completed" }
      ]
    },
    {
      id: 2,
      cnr: "KLHC010056782025",
      client: "Priya Raj",
      type: "Bail Application",
      opponent: "Circle Inspector, Kochi",
      nextHearing: "2026-02-15",
      stage: "Hearing",
      status: "Active",
      priority: "Critical",
      acts: "NDPS Act Section 20(b)(ii)(C)",
      filingDate: "2026-01-28",
      policeStation: "Ernakulam Central PS",
      history: [
        { date: "2026-02-15", event: "Bail hearing scheduled", status: "upcoming" },
        { date: "2026-02-05", event: "Public Prosecutor filed objections", status: "completed" },
        { date: "2026-01-30", event: "Notice issued to State", status: "completed" },
        { date: "2026-01-28", event: "Bail application filed", status: "completed" }
      ]
    },
    {
      id: 3,
      cnr: "KLHC010099882024",
      client: "Green Earth NGO",
      type: "Public Interest Litigation",
      opponent: "Industrial Corp Ltd",
      nextHearing: "2026-03-01",
      stage: "Evidence",
      status: "Pending",
      priority: "Medium",
      acts: "Environment Protection Act 1986, Water Act 1974",
      filingDate: "2024-11-15",
      policeStation: "N/A",
      history: [
        { date: "2026-03-01", event: "Evidence hearing scheduled", status: "upcoming" },
        { date: "2026-01-20", event: "Expert witness testimony recorded", status: "completed" },
        { date: "2025-12-10", event: "Site inspection completed", status: "completed" },
        { date: "2025-10-05", event: "Respondent filed counter affidavit", status: "completed" },
        { date: "2024-11-15", event: "PIL filed", status: "completed" }
      ]
    },
    {
      id: 4,
      cnr: "KLHC010044332024",
      client: "Sarah Thomas",
      type: "Divorce Petition",
      opponent: "Mathew Thomas",
      nextHearing: "N/A",
      stage: "Verdict Reserved",
      status: "Closed",
      priority: "Low",
      acts: "Hindu Marriage Act Section 13(1)(ia)",
      filingDate: "2024-03-10",
      policeStation: "N/A",
      history: [
        { date: "2026-01-15", event: "Verdict reserved by court", status: "completed" },
        { date: "2025-12-20", event: "Final arguments concluded", status: "completed" },
        { date: "2025-11-10", event: "Cross-examination completed", status: "completed" },
        { date: "2025-09-05", event: "Evidence stage began", status: "completed" },
        { date: "2024-03-10", event: "Divorce petition filed", status: "completed" }
      ]
    }
  ]);

  // --- STATE FOR FILTERS ---
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilter, setStageFilter] = useState("All");

  // --- MODAL STATES ---
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [timelineModalOpen, setTimelineModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);

  // --- MODAL HANDLERS ---
  const handleOpenDetails = (caseData) => {
    setSelectedCase(caseData);
    setDetailsModalOpen(true);
  };

  const handleOpenTimeline = (caseData) => {
    setSelectedCase(caseData);
    setTimelineModalOpen(true);
  };

  const handleCloseModals = () => {
    setDetailsModalOpen(false);
    setTimelineModalOpen(false);
    setSelectedCase(null);
  };

  // --- FILTER LOGIC ---
  const filteredCases = cases.filter(c => {
    const matchesSearch = 
      c.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
      c.cnr.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === "All" || c.stage === stageFilter;
    return matchesSearch && matchesStage;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'success';
      case 'Pending': return 'warning';
      case 'Closed': return 'default';
      default: return 'primary';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Critical': return 'error';
      case 'High': return 'warning';
      default: return 'info';
    }
  };

  const getStageColor = (stage) => {
    switch(stage) {
      case 'Admission': return 'info';
      case 'Hearing': return 'primary';
      case 'Evidence': return 'secondary';
      case 'Verdict Reserved': return 'warning';
      default: return 'default';
    }
  };

  // Calculate quick stats
  const totalCases = cases.length;
  const hearingsThisWeek = cases.filter(c => {
    if (c.nextHearing === 'N/A') return false;
    const hearingDate = new Date(c.nextHearing);
    const today = new Date();
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    return hearingDate >= today && hearingDate <= weekFromNow;
  }).length;

  // Check if hearing is urgent (today or tomorrow)
  const isUrgentHearing = (dateStr) => {
    if (dateStr === 'N/A') return false;
    const hearingDate = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    hearingDate.setHours(0, 0, 0, 0);
    return hearingDate.getTime() === today.getTime() || hearingDate.getTime() === tomorrow.getTime();
  };

  return (
    <Box sx={{ p: 3, bgcolor: '#f8fafc', minHeight: '100vh' }}>
      {/* Header Section */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold" color="primary.main">
            My Docket
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Active Case Registry
          </Typography>
        </Box>
        <Box display="flex" gap={2} alignItems="center">
          {/* Quick Stats */}
          <Chip 
            label={`Total Cases: ${totalCases}`}
            color="primary"
            sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}
          />
          <Chip 
            label={`Hearings This Week: ${hearingsThisWeek}`}
            color={hearingsThisWeek > 0 ? 'warning' : 'default'}
            sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}
          />
          <Button 
            variant="contained" 
            color="secondary"
            startIcon={<AddIcon />} 
            onClick={() => navigate('/lawyer/file-case')}
            sx={{ borderRadius: 2, textTransform: 'none', px: 3 }}
          >
            File New Case
          </Button>
        </Box>
      </Box>

      {/* Search & Filter Toolbar */}
      <Paper elevation={0} sx={{ p: 2, mb: 3, borderRadius: 3, border: '1px solid #e2e8f0' }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search by CNR Number, Client Name, or Case Type..."
              variant="outlined"
              size="medium"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="action" />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Filter by Case Stage"
              size="medium"
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <FilterList color="action" />
                  </InputAdornment>
                ),
              }}
            >
              <MenuItem value="All">All Stages</MenuItem>
              <MenuItem value="Admission">Admission</MenuItem>
              <MenuItem value="Hearing">Hearing</MenuItem>
              <MenuItem value="Evidence">Evidence</MenuItem>
              <MenuItem value="Verdict Reserved">Verdict Reserved</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Cases Table */}
      <TableContainer 
        component={Paper} 
        elevation={0} 
        sx={{ borderRadius: 3, border: '1px solid #e2e8f0' }}
      >
        <Table>
          <TableHead sx={{ bgcolor: '#f1f5f9' }}>
            <TableRow>
              <TableCell><strong>CNR Number</strong></TableCell>
              <TableCell><strong>Client & Case Type</strong></TableCell>
              <TableCell><strong>Court / Bench</strong></TableCell>
              <TableCell><strong>Opposing Party</strong></TableCell>
              <TableCell><strong>Next Hearing</strong></TableCell>
              <TableCell><strong>Stage</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredCases.length > 0 ? (
              filteredCases.map((row) => (
                <TableRow key={row.id} hover sx={{ '&:hover': { bgcolor: '#f8fafc' } }}>
                  <TableCell>
                    <Typography 
                      variant="body2" 
                      fontFamily="monospace" 
                      fontWeight="medium"
                      sx={{ letterSpacing: '0.5px' }}
                    >
                      {row.cnr}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2" fontWeight="bold" color="text.primary">
                      {row.client}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {row.type}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      High Court - Bench B
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{row.opponent}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography 
                      variant="body2" 
                      fontWeight={isUrgentHearing(row.nextHearing) ? 'bold' : 'medium'}
                      color={
                        row.nextHearing === 'N/A' 
                          ? 'text.disabled' 
                          : isUrgentHearing(row.nextHearing)
                          ? 'error.main'
                          : 'text.primary'
                      }
                    >
                      {row.nextHearing}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={row.stage} 
                      color={getStageColor(row.stage)} 
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Case Details">
                      <IconButton 
                        color="primary" 
                        size="small"
                        onClick={() => handleOpenDetails(row)}
                      >
                        <ViewIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Case History">
                      <IconButton 
                        color="default" 
                        size="small"
                        onClick={() => handleOpenTimeline(row)}
                      >
                        <HistoryIcon />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} align="center" sx={{ py: 8 }}>
                  <GavelIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No Cases Found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {searchTerm || stageFilter !== 'All' 
                      ? 'Try adjusting your search or filter criteria'
                      : 'Your docket is empty. Start by filing a new case.'}
                  </Typography>
                  {(searchTerm || stageFilter !== 'All') && (
                    <Button 
                      variant="outlined" 
                      onClick={() => {
                        setSearchTerm('');
                        setStageFilter('All');
                      }}
                    >
                      Clear All Filters
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Case Details Modal */}
      <Dialog 
        open={detailsModalOpen} 
        onClose={handleCloseModals}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle sx={{ bgcolor: '#1976d2', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" fontWeight="bold">
              {selectedCase?.client} vs {selectedCase?.opponent}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              CNR: {selectedCase?.cnr}
            </Typography>
          </Box>
          <IconButton onClick={handleCloseModals} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <ActsIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Acts & Sections
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight="medium">
                {selectedCase?.acts}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <CalendarIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Filing Date
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight="medium">
                {selectedCase?.filingDate}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LocationIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Police Station
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight="medium">
                {selectedCase?.policeStation}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <DescriptionIcon color="primary" />
                <Typography variant="subtitle2" color="text.secondary">
                  Case Type
                </Typography>
              </Box>
              <Typography variant="body1" fontWeight="medium">
                {selectedCase?.type}
              </Typography>
            </Grid>
          </Grid>
          <Divider sx={{ my: 3 }} />
          <Box sx={{ bgcolor: '#e3f2fd', p: 2, borderRadius: 2, border: '2px solid #1976d2' }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Current Status
            </Typography>
            <Chip 
              label={selectedCase?.stage} 
              color={getStageColor(selectedCase?.stage)} 
              sx={{ fontWeight: 'bold', fontSize: '1rem', py: 2.5, px: 1 }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, gap: 1 }}>
          <Button onClick={handleCloseModals} variant="outlined">
            Close
          </Button>
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => navigate(`/lawyer/case/${selectedCase?.id}`)}
          >
            View Full Case File
          </Button>
        </DialogActions>
      </Dialog>

      {/* Case Timeline Modal */}
      <Dialog 
        open={timelineModalOpen} 
        onClose={handleCloseModals}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ bgcolor: '#424242', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" fontWeight="bold">
              Case History & Proceedings
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              {selectedCase?.client} - {selectedCase?.cnr}
            </Typography>
          </Box>
          <IconButton onClick={handleCloseModals} sx={{ color: 'white' }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ mt: 2 }}>
          <List>
            {selectedCase?.history?.map((event, index) => (
              <React.Fragment key={index}>
                <ListItem 
                  sx={{ 
                    pl: 0,
                    position: 'relative',
                    '&::before': index < selectedCase.history.length - 1 ? {
                      content: '""',
                      position: 'absolute',
                      left: 19,
                      top: 40,
                      bottom: -20,
                      width: 2,
                      bgcolor: event.status === 'upcoming' ? '#1976d2' : '#bdbdbd'
                    } : {}
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      bgcolor: event.status === 'upcoming' ? '#1976d2' : '#4caf50',
                      color: 'white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mr: 2,
                      flexShrink: 0,
                      zIndex: 1
                    }}
                  >
                    {event.status === 'upcoming' ? (
                      <CalendarIcon fontSize="small" />
                    ) : (
                      <Typography variant="caption" fontWeight="bold">✓</Typography>
                    )}
                  </Box>
                  <ListItemText
                    primary={
                      <Typography variant="body1" fontWeight="bold" color={event.status === 'upcoming' ? 'primary' : 'text.primary'}>
                        {event.event}
                      </Typography>
                    }
                    secondary={
                      <Typography variant="body2" color="text.secondary">
                        {event.date}
                      </Typography>
                    }
                  />
                  {event.status === 'upcoming' && (
                    <Chip label="Upcoming" color="primary" size="small" />
                  )}
                </ListItem>
                {index < selectedCase.history.length - 1 && <Divider sx={{ my: 1 }} />}
              </React.Fragment>
            ))}
          </List>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseModals} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MyDocket;
