import { useState, useEffect } from 'react';
import api from '../../api/axios';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  InputAdornment,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Divider,
  Badge,
  Skeleton,
  CircularProgress
} from '@mui/material';
import {
  Search as SearchIcon,
  Gavel as GavelIcon,
  Warning as WarningIcon,
  Info as InfoIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  Close as CloseIcon,
  Notifications as NotificationsIcon,
  CheckCircle as CheckCircleIcon,
  DoneAll as DoneAllIcon
} from '@mui/icons-material';

export default function Notices() {
  // --- STATE ---
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(0); // 0=All, 1=Unread, 2=Judgments, 3=Urgent
  const [openModal, setOpenModal] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [notices, setNotices] = useState([]);

  // Fetch notices from backend on mount
  useEffect(() => {
    fetchNotices();
  }, []);

  const fetchNotices = async () => {
    try {
      setLoading(true);
      const response = await api.get('/notices');
      if (response.data.success) {
        // Map backend data to frontend format
        const mappedNotices = response.data.notices.map(notice => ({
          id: notice.id,
          type: mapNoticeType(notice.type),
          title: notice.title,
          caseId: notice.cnr_number || 'N/A',
          date: new Date(notice.issued_date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          }),
          read: notice.read_status,
          severity: mapSeverity(notice.type),
          body: notice.message
        }));
        setNotices(mappedNotices);
      }
    } catch (error) {
      console.error('Failed to fetch notices:', error);
    } finally {
      setLoading(false);
    }
  };

  // Map backend notice type to frontend display type
  const mapNoticeType = (type) => {
    switch (type) {
      case 'SUMMONS':
        return 'Urgent';
      case 'JUDGMENT':
        return 'Judgment';
      case 'ORDER':
        return 'Info';
      case 'NOTICE':
      default:
        return 'Info';
    }
  };

  // Map notice type to severity color
  const mapSeverity = (type) => {
    switch (type) {
      case 'SUMMONS':
        return 'error'; // Red
      case 'JUDGMENT':
        return 'success'; // Green
      case 'ORDER':
      case 'NOTICE':
      default:
        return 'info'; // Blue
    }
  };

  // --- FILTER LOGIC ---
  const filteredNotices = notices.filter((notice) => {
    // Search filter
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.type.toLowerCase().includes(searchQuery.toLowerCase());

    // Tab filter
    let matchesTab = true;
    if (activeTab === 1) matchesTab = !notice.read; // Unread
    if (activeTab === 2) matchesTab = notice.type === 'Judgment'; // Judgments
    if (activeTab === 3) matchesTab = notice.type === 'Urgent'; // Urgent

    return matchesSearch && matchesTab;
  });

  // --- HANDLERS ---
  const handleOpenModal = async (notice) => {
    setSelectedNotice(notice);
    setOpenModal(true);
    
    // Mark as read when opened
    if (!notice.read) {
      try {
        await api.patch(`/notices/${notice.id}/read`);
        // Update local state
        setNotices(notices.map(n => n.id === notice.id ? { ...n, read: true } : n));
      } catch (error) {
        console.error('Failed to mark notice as read:', error);
      }
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedNotice(null);
  };

  const handleMarkAllRead = async () => {
    try {
      await api.patch('/notices/mark-all-read');
      // Update local state
      setNotices(notices.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Failed to mark all notices as read:', error);
    }
  };

  const handleDownloadOrder = (caseId) => {
    alert(`Downloading order for case: ${caseId}`);
    // In production: trigger actual PDF download
  };

  // --- HELPER FUNCTIONS ---
  const getNoticeIcon = (type) => {
    switch (type) {
      case 'Urgent':
        return <WarningIcon sx={{ fontSize: 28 }} />;
      case 'Judgment':
        return <GavelIcon sx={{ fontSize: 28 }} />;
      case 'Info':
        return <InfoIcon sx={{ fontSize: 28 }} />;
      default:
        return <NotificationsIcon sx={{ fontSize: 28 }} />;
    }
  };

  const getBorderColor = (severity) => {
    switch (severity) {
      case 'error':
        return '#d32f2f'; // Red
      case 'success':
        return '#2e7d32'; // Green
      case 'info':
        return '#1976d2'; // Blue
      default:
        return '#757575'; // Gray
    }
  };

  const unreadCount = notices.filter(n => !n.read).length;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Badge badgeContent={unreadCount} color="error" sx={{ mr: 2 }}>
            <NotificationsIcon sx={{ fontSize: 40, color: 'primary.main' }} />
          </Badge>
          <Box>
            <Typography variant="h4" fontWeight="600">
              Notices & Orders
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Official updates from the Court Registry
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Toolbar */}
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
          {/* Search Bar */}
          <TextField
            placeholder="Search by Case Number or Keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{ flexGrow: 1, minWidth: 300 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              )
            }}
          />

          {/* Mark All Read Button */}
          <Button
            variant="outlined"
            startIcon={<DoneAllIcon />}
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
          >
            Mark All Read
          </Button>
        </Box>

        {/* Filter Tabs */}
        <Tabs
          value={activeTab}
          onChange={(e, newValue) => setActiveTab(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab label="All" />
          <Tab 
            label={
              <Badge badgeContent={unreadCount} color="error">
                <span style={{ marginRight: unreadCount > 0 ? 16 : 0 }}>Unread</span>
              </Badge>
            } 
          />
          <Tab label="Judgments" />
          <Tab label="Urgent" />
        </Tabs>
      </Paper>

      {/* Main Notice List */}
      <Paper elevation={3}>
        {loading ? (
          // Loading Skeletons
          <List sx={{ p: 0 }}>
            {[1, 2, 3].map((item) => (
              <Box key={item}>
                <ListItem sx={{ py: 2.5, px: 3 }}>
                  <ListItemIcon sx={{ minWidth: 56 }}>
                    <Skeleton variant="circular" width={40} height={40} />
                  </ListItemIcon>
                  <ListItemText
                    primary={<Skeleton variant="text" width="60%" height={28} />}
                    secondary={
                      <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                        <Skeleton variant="text" width={120} height={20} />
                        <Skeleton variant="text" width={80} height={20} />
                        <Skeleton variant="text" width={60} height={20} />
                      </Box>
                    }
                  />
                  <Skeleton variant="circular" width={40} height={40} />
                </ListItem>
                {item < 3 && <Divider />}
              </Box>
            ))}
          </List>
        ) : filteredNotices.length > 0 ? (
          <List sx={{ p: 0 }}>
            {filteredNotices.map((notice, index) => (
              <Box key={notice.id}>
                <ListItem
                  sx={{
                    py: 2.5,
                    px: 3,
                    borderLeft: `5px solid ${getBorderColor(notice.severity)}`,
                    bgcolor: notice.read ? 'background.paper' : 'action.hover',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    '&:hover': {
                      bgcolor: 'action.selected'
                    }
                  }}
                  onClick={() => handleOpenModal(notice)}
                >
                  {/* Icon */}
                  <ListItemIcon sx={{ minWidth: 56 }}>
                    <Box
                      sx={{
                        color: `${notice.severity}.main`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {getNoticeIcon(notice.type)}
                    </Box>
                  </ListItemIcon>

                  {/* Content */}
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                        <Typography
                          variant="body1"
                          fontWeight={notice.read ? 500 : 700}
                          sx={{ flexGrow: 1 }}
                        >
                          {notice.title}
                        </Typography>
                        {!notice.read && (
                          <Chip
                            label="NEW"
                            size="small"
                            color="error"
                            sx={{ height: 20, fontSize: '0.7rem', fontWeight: 600 }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 0.5 }}>
                        <Typography
                          variant="caption"
                          sx={{
                            fontFamily: 'monospace',
                            bgcolor: 'grey.100',
                            px: 1,
                            py: 0.3,
                            borderRadius: 1,
                            fontSize: '0.75rem'
                          }}
                        >
                          {notice.caseId}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {notice.date}
                        </Typography>
                        <Chip
                          label={notice.type}
                          size="small"
                          color={notice.severity}
                          variant="outlined"
                          sx={{ height: 22, fontSize: '0.7rem' }}
                        />
                      </Box>
                    }
                  />

                  {/* Action Button */}
                  <IconButton
                    color="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenModal(notice);
                    }}
                  >
                    <ViewIcon />
                  </IconButton>
                </ListItem>
                {index < filteredNotices.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
        ) : (
          // Empty State
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <NotificationsIcon sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No notices found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {searchQuery || activeTab !== 0
                ? 'Try adjusting your search or filter'
                : 'Court notices and orders will appear here'}
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Notice Details Modal */}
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
        {selectedNotice && (
          <>
            {/* Modal Header */}
            <DialogTitle
              sx={{
                bgcolor: `${selectedNotice.severity}.main`,
                color: 'white',
                pb: 2
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box sx={{ color: 'white' }}>
                    {getNoticeIcon(selectedNotice.type)}
                  </Box>
                  <Box>
                    <Typography variant="h5" fontWeight="600" gutterBottom>
                      {selectedNotice.title}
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
                      Case: {selectedNotice.caseId}
                    </Typography>
                  </Box>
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
              {/* Notice Metadata */}
              <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
                <Chip
                  label={selectedNotice.type}
                  color={selectedNotice.severity}
                  sx={{ fontWeight: 600 }}
                />
                <Chip
                  icon={<CheckCircleIcon />}
                  label={selectedNotice.read ? 'Read' : 'Unread'}
                  variant="outlined"
                />
                <Typography variant="body2" color="text.secondary" sx={{ ml: 'auto', alignSelf: 'center' }}>
                  Received: {selectedNotice.date}
                </Typography>
              </Box>

              <Divider sx={{ mb: 3 }} />

              {/* Notice Body */}
              <Paper elevation={0} sx={{ p: 3, bgcolor: 'grey.50' }}>
                <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                  {selectedNotice.body}
                </Typography>
              </Paper>

              {/* Additional Info */}
              {selectedNotice.type === 'Judgment' && (
                <Box sx={{ mt: 3 }}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2,
                      bgcolor: 'success.lighter',
                      border: '1px solid',
                      borderColor: 'success.light'
                    }}
                  >
                    <Typography variant="body2" color="success.dark" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckCircleIcon fontSize="small" />
                      Official court order is available for download
                    </Typography>
                  </Paper>
                </Box>
              )}
            </DialogContent>

            {/* Modal Footer */}
            <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
              <Button
                variant="outlined"
                onClick={() => handleDownloadOrder(selectedNotice.caseId)}
                startIcon={<DownloadIcon />}
              >
                Download Order (PDF)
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
