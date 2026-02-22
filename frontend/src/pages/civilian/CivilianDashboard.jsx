import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Skeleton
} from '@mui/material';
import {
  FolderOpen as FolderIcon,
  Gavel as GavelIcon,
  Notifications as NotificationsIcon,
  Event as EventIcon,
  Add as AddIcon,
  Search as SearchIcon,
  PersonAdd as FindLawyerIcon,
  CheckCircle as CheckCircleIcon,
  Warning as WarningIcon,
  Description as DocumentIcon
} from '@mui/icons-material';
export default function CivilianDashboard() {
  const navigate = useNavigate();

  // Loading State
  const [loading, setLoading] = useState(true);

  // Metrics State
  const [metrics, setMetrics] = useState({
    totalCases: 0,
    activeCases: 0,
    pendingCases: 0,
    closedCases: 0
  });

  // Stats State
  const [stats, setStats] = useState({
    nextHearingDate: 'Loading...',
    unreadNotices: 0
  });

  // Recent Activities State
  const [activities, setActivities] = useState([]);

  // Fetch Dashboard Data on Mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        // Fetch metrics from backend
        const metricsResponse = await api.get('/dashboard/metrics');
        if (metricsResponse.data.success) {
          setMetrics(metricsResponse.data.metrics);
        }

        // Fetch unread notices count
        const noticesResponse = await api.get('/notices/unread-count');
        if (noticesResponse.data.success) {
          setStats(prev => ({
            ...prev,
            unreadNotices: noticesResponse.data.unreadCount
          }));
        }

        // Fetch next hearing (placeholder - you can implement this endpoint)
        // For now, using mock data
        setStats(prev => ({
          ...prev,
          nextHearingDate: 'Feb 12, 2026'
        }));

        // Load Recent Activity Timeline (placeholder - you can implement this endpoint)
        setActivities([
          {
            id: 1,
            title: 'Hearing Scheduled',
            desc: 'Property Dispute (PD 234/2025) listed for Feb 12.',
            date: 'Today, 09:30 AM',
            type: 'hearing'
          },
          {
            id: 2,
            title: 'Document Verified',
            desc: 'Your Affidavit has been verified by the Registry.',
            date: 'Yesterday, 4:00 PM',
            type: 'success'
          },
          {
            id: 3,
            title: 'New Notice Received',
            desc: 'Defect notice regarding filing #9988.',
            date: 'Feb 06, 2026',
            type: 'alert'
          },
          {
            id: 4,
            title: 'Lawyer Linked',
            desc: 'Adv. Rahul Nair accepted your request.',
            date: '2 days ago',
            type: 'success'
          }
        ]);

        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Get icon based on activity type
  const getActivityIcon = (type) => {
    switch (type) {
      case 'hearing':
        return <GavelIcon sx={{ color: '#1976d2' }} />;
      case 'success':
        return <CheckCircleIcon sx={{ color: '#2e7d32' }} />;
      case 'alert':
        return <WarningIcon sx={{ color: '#ed6c02' }} />;
      default:
        return <DocumentIcon sx={{ color: '#757575' }} />;
    }
  };

  // Get background color based on activity type
  const getActivityBgColor = (type) => {
    switch (type) {
      case 'hearing':
        return '#e3f2fd';
      case 'success':
        return '#e8f5e9';
      case 'alert':
        return '#fff3e0';
      default:
        return '#f5f5f5';
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Welcome Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          Welcome back, Arun!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here is what's happening with your legal cases today.
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Total Cases */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #1976d2' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Total Cases
                  </Typography>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} />
                  ) : (
                    <Typography variant="h3" fontWeight="600" color="primary.main">
                      {metrics.totalCases}
                    </Typography>
                  )}
                </Box>
                <Avatar sx={{ bgcolor: '#e3f2fd', width: 56, height: 56 }}>
                  <FolderIcon sx={{ fontSize: 32, color: '#1976d2' }} />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Active Cases */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #2e7d32' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Active Cases
                  </Typography>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} />
                  ) : (
                    <Typography variant="h3" fontWeight="600" color="success.main">
                      {metrics.activeCases}
                    </Typography>
                  )}
                </Box>
                <Avatar sx={{ bgcolor: '#e8f5e9', width: 56, height: 56 }}>
                  <GavelIcon sx={{ fontSize: 32, color: '#2e7d32' }} />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Pending Cases */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #ed6c02' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Pending Cases
                  </Typography>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} />
                  ) : (
                    <Typography variant="h3" fontWeight="600" color="warning.main">
                      {metrics.pendingCases}
                    </Typography>
                  )}
                </Box>
                <Avatar sx={{ bgcolor: '#fff3e0', width: 56, height: 56 }}>
                  <EventIcon sx={{ fontSize: 32, color: '#ed6c02' }} />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Closed Cases */}
        <Grid item xs={12} sm={6} md={3}>
          <Card elevation={2} sx={{ height: '100%', borderTop: '4px solid #757575' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Closed Cases
                  </Typography>
                  {loading ? (
                    <Skeleton variant="text" width={60} height={60} />
                  ) : (
                    <Typography variant="h3" fontWeight="600" sx={{ color: '#757575' }}>
                      {metrics.closedCases}
                    </Typography>
                  )}
                </Box>
                <Avatar sx={{ bgcolor: '#f5f5f5', width: 56, height: 56 }}>
                  <CheckCircleIcon sx={{ fontSize: 32, color: '#757575' }} />
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={3}>
        {/* Left Column - Recent Activity Timeline */}
        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 3 }}>
              Recent Activity
            </Typography>

            {loading ? (
              <List sx={{ width: '100%' }}>
                {[1, 2, 3, 4].map((item) => (
                  <Box key={item}>
                    <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Skeleton variant="circular" width={40} height={40} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={<Skeleton variant="text" width="40%" height={28} />}
                        secondary={
                          <Box>
                            <Skeleton variant="text" width="80%" height={20} />
                            <Skeleton variant="text" width="30%" height={16} />
                          </Box>
                        }
                      />
                    </ListItem>
                    {item < 4 && <Divider variant="inset" component="li" />}
                  </Box>
                ))}
              </List>
            ) : (
              <List sx={{ width: '100%' }}>
                {activities.map((activity, index) => (
                  <Box key={activity.id}>
                    <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: getActivityBgColor(activity.type) }}>
                          {getActivityIcon(activity.type)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="subtitle1" fontWeight="600">
                            {activity.title}
                          </Typography>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                              {activity.desc}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {activity.date}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < activities.length - 1 && <Divider variant="inset" component="li" />}
                  </Box>
                ))}
              </List>
            )}
          </Paper>
        </Grid>

        {/* Right Column - Quick Actions & Status */}
        <Grid item xs={12} md={4}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Next Hearing Card */}
            <Card
              elevation={3}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <GavelIcon sx={{ mr: 1 }} />
                  <Typography variant="overline" fontWeight="600">
                    Next Hearing
                  </Typography>
                </Box>
                {loading ? (
                  <>
                    <Skeleton variant="text" width="60%" height={40} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                    <Skeleton variant="text" width="80%" height={24} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                    <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.3)' }} />
                    <Skeleton variant="text" width="70%" height={24} sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} />
                  </>
                ) : (
                  <>
                    <Typography variant="h5" fontWeight="600" gutterBottom>
                      Feb 12, 2026
                    </Typography>
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      10:00 AM @ High Court Hall 4
                    </Typography>
                    <Divider sx={{ my: 2, borderColor: 'rgba(255,255,255,0.3)' }} />
                    <Typography variant="body2" sx={{ opacity: 0.9 }}>
                      Property Dispute (PD 234/2025)
                    </Typography>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h6" fontWeight="600" gutterBottom sx={{ mb: 2 }}>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/civilian/file-case')}
                  sx={{ py: 1.5 }}
                >
                  File New Case
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  startIcon={<SearchIcon />}
                  onClick={() => navigate('/civilian/my-cases')}
                  sx={{ py: 1.5 }}
                >
                  Search Case Status
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  startIcon={<FindLawyerIcon />}
                  onClick={() => navigate('/civilian/legal-assistant')}
                  sx={{ py: 1.5 }}
                >
                  Find a Lawyer
                </Button>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
