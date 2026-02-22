import { useState, useEffect } from 'react'
import {
  Box, Typography, Paper, Grid, Button, TextField, Chip,
  List, ListItem, ListItemButton, ListItemText, Divider,
  Dialog, DialogTitle, DialogContent, DialogActions, Alert,
  Skeleton, CircularProgress, Snackbar
} from '@mui/material'
import {
  Description as DocIcon,
  CheckCircle as AdmitIcon,
  Cancel as DismissIcon,
  Gavel as GavelIcon
} from '@mui/icons-material'
import api from '../../api/axios'

export default function NewFilings() {
  const [filings, setFilings] = useState([])
  const [selectedFiling, setSelectedFiling] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [admitDialog, setAdmitDialog] = useState(false)
  const [dismissDialog, setDismissDialog] = useState(false)
  const [rejectionReason, setRejectionReason] = useState('')
  const [processing, setProcessing] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  // Fetch pending cases on mount
  useEffect(() => {
    fetchPendingCases()
  }, [])

  const fetchPendingCases = async () => {
    try {
      setLoading(true)
      const response = await api.get('/api/judge/pending')
      
      if (response.data.success) {
        setFilings(response.data.cases)
        if (response.data.cases.length > 0 && !selectedFiling) {
          setSelectedFiling(response.data.cases[0])
        }
      }
    } catch (err) {
      console.error('Failed to fetch pending cases:', err)
      setError(err.response?.data?.message || 'Failed to load pending cases')
    } finally {
      setLoading(false)
    }
  }

  const handleAdmitCase = async () => {
    if (!selectedFiling) return

    try {
      setProcessing(true)
      const response = await api.patch(`/api/judge/${selectedFiling.id}/decision`, {
        decision: 'ACCEPT'
      })

      if (response.data.success) {
        const { diary_number, hearing_date } = response.data.case
        
        setSnackbar({
          open: true,
          message: `Case admitted! Diary Number: ${diary_number}, Hearing: ${hearing_date}`,
          severity: 'success'
        })

        // Remove case from list
        const updatedFilings = filings.filter(f => f.id !== selectedFiling.id)
        setFilings(updatedFilings)
        setSelectedFiling(updatedFilings[0] || null)
        setAdmitDialog(false)
      }
    } catch (err) {
      console.error('Failed to admit case:', err)
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to admit case',
        severity: 'error'
      })
    } finally {
      setProcessing(false)
    }
  }

  const handleDismissCase = async () => {
    if (!selectedFiling || !rejectionReason.trim()) {
      setSnackbar({
        open: true,
        message: 'Please provide a rejection reason',
        severity: 'error'
      })
      return
    }

    try {
      setProcessing(true)
      const response = await api.patch(`/api/judge/${selectedFiling.id}/decision`, {
        decision: 'REJECT',
        rejection_reason: rejectionReason
      })

      if (response.data.success) {
        setSnackbar({
          open: true,
          message: 'Case dismissed successfully',
          severity: 'success'
        })

        // Remove case from list
        const updatedFilings = filings.filter(f => f.id !== selectedFiling.id)
        setFilings(updatedFilings)
        setSelectedFiling(updatedFilings[0] || null)
        setDismissDialog(false)
        setRejectionReason('')
      }
    } catch (err) {
      console.error('Failed to dismiss case:', err)
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Failed to dismiss case',
        severity: 'error'
      })
    } finally {
      setProcessing(false)
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ color: 'error.main', fontWeight: 600 }}>
          New Filings - Judge's Inbox
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Review and admit newly filed petitions
        </Typography>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Empty State */}
      {!loading && filings.length === 0 && (
        <Paper elevation={3} sx={{ p: 6, textAlign: 'center' }}>
          <GavelIcon sx={{ fontSize: 80, color: 'grey.400', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No Pending Filings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            All cases have been reviewed
          </Typography>
        </Paper>
      )}

      {/* Master-Detail Layout */}
      {(loading || filings.length > 0) && (
        <Grid container spacing={3}>
          {/* Left Sidebar - Filing List */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ height: '75vh', display: 'flex', flexDirection: 'column' }}>
              {/* Header */}
              <Box sx={{ p: 2, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h6" fontWeight="bold">
                  Pending Filings ({loading ? '...' : filings.length})
                </Typography>
              </Box>

              {/* Scrollable List */}
              <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
                {loading ? (
                  <Box sx={{ p: 2 }}>
                    {[1, 2, 3].map((i) => (
                      <Skeleton key={i} variant="rectangular" height={80} sx={{ mb: 2 }} />
                    ))}
                  </Box>
                ) : (
                  <List disablePadding>
                    {filings.map((filing, index) => (
                      <Box key={filing.id}>
                        <ListItem disablePadding>
                          <ListItemButton
                            selected={selectedFiling?.id === filing.id}
                            onClick={() => setSelectedFiling(filing)}
                            sx={{
                              py: 2,
                              '&.Mui-selected': {
                                bgcolor: 'error.light',
                                '&:hover': {
                                  bgcolor: 'error.light'
                                }
                              }
                            }}
                          >
                            <ListItemText
                              primary={
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                                  <Typography variant="body1" fontWeight="bold">
                                    {filing.petitioner_name}
                                  </Typography>
                                  {filing.is_urgent && (
                                    <Chip 
                                      label="Urgent" 
                                      size="small"
                                      color="error"
                                      sx={{ ml: 1 }}
                                    />
                                  )}
                                </Box>
                              }
                              secondary={
                                <Box>
                                  <Typography variant="body2" color="text.secondary">
                                    {filing.case_type}
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary">
                                    CNR: {filing.cnr_number}
                                  </Typography>
                                </Box>
                              }
                            />
                          </ListItemButton>
                        </ListItem>
                        {index < filings.length - 1 && <Divider />}
                      </Box>
                    ))}
                  </List>
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Main Panel - Review Area */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ height: '75vh', display: 'flex', flexDirection: 'column' }}>
              {/* Header */}
              <Box sx={{ p: 2, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h6" fontWeight="bold">
                  Case Details
                </Typography>
              </Box>

              {/* Content - Scrollable */}
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 3 }}>
                {loading || !selectedFiling ? (
                  <Box>
                    <Skeleton variant="text" width="60%" height={40} sx={{ mb: 2 }} />
                    <Skeleton variant="rectangular" height={200} sx={{ mb: 2 }} />
                    <Skeleton variant="rectangular" height={150} />
                  </Box>
                ) : (
                  <>
                    {/* Case Details */}
                    <Box sx={{ mb: 3 }}>
                      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        Petitioner Name
                      </Typography>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {selectedFiling.petitioner_name}
                      </Typography>

                      <Grid container spacing={2} sx={{ mt: 1 }}>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="text.secondary">
                            CNR Number
                          </Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {selectedFiling.cnr_number}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="text.secondary">
                            Case Type
                          </Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {selectedFiling.case_type}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="text.secondary">
                            Respondent
                          </Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {selectedFiling.respondent_name}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="text.secondary">
                            Filing Date
                          </Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {new Date(selectedFiling.filing_date).toLocaleDateString()}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="text.secondary">
                            Filer
                          </Typography>
                          <Typography variant="body1" fontWeight="bold">
                            {selectedFiling.filer_name || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="subtitle2" color="text.secondary">
                            Urgency Level
                          </Typography>
                          <Chip 
                            label={selectedFiling.is_urgent ? 'Urgent' : 'Normal'} 
                            size="small"
                            color={selectedFiling.is_urgent ? 'error' : 'default'}
                          />
                        </Grid>
                      </Grid>
                    </Box>

                    <Divider sx={{ my: 3 }} />

                    {/* Summary */}
                    {selectedFiling.case_description && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                          Case Description
                        </Typography>
                        <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                          <Typography variant="body2" color="text.secondary">
                            {selectedFiling.case_description}
                          </Typography>
                        </Paper>
                      </Box>
                    )}

                    {/* Document Preview */}
                    {selectedFiling.petition_path && (
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                          Petition Document
                        </Typography>
                        <Paper 
                          variant="outlined" 
                          sx={{ 
                            p: 4, 
                            bgcolor: 'grey.200',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: 200
                          }}
                        >
                          <Box sx={{ textAlign: 'center' }}>
                            <DocIcon sx={{ fontSize: 60, color: 'grey.500', mb: 2 }} />
                            <Typography variant="h6" color="text.secondary">
                              {selectedFiling.petition_file || 'Petition PDF'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Path: {selectedFiling.petition_path}
                            </Typography>
                          </Box>
                        </Paper>
                      </Box>
                    )}
                  </>
                )}
              </Box>

              {/* Action Bar - Sticky Footer */}
              {selectedFiling && (
                <Box 
                  sx={{ 
                    p: 2, 
                    borderTop: 1, 
                    borderColor: 'divider',
                    bgcolor: 'background.paper',
                    display: 'flex',
                    gap: 2
                  }}
                >
                  <Button
                    variant="contained"
                    color="success"
                    size="large"
                    startIcon={processing ? <CircularProgress size={20} color="inherit" /> : <AdmitIcon />}
                    onClick={() => setAdmitDialog(true)}
                    disabled={processing}
                    sx={{ flex: 1, fontWeight: 'bold' }}
                  >
                    Admit Case
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    size="large"
                    startIcon={<DismissIcon />}
                    onClick={() => setDismissDialog(true)}
                    disabled={processing}
                    sx={{ flex: 1, fontWeight: 'bold' }}
                  >
                    Dismiss
                  </Button>
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>
      )}

      {/* Admit Case Dialog */}
      <Dialog open={admitDialog} onClose={() => !processing && setAdmitDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Admit Case to Court System</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
              This will automatically generate a diary number and schedule the first hearing date.
            </Typography>

            {selectedFiling && (
              <Paper variant="outlined" sx={{ p: 2, bgcolor: 'grey.50' }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Case Details
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {selectedFiling.cnr_number}
                </Typography>
                <Typography variant="body2">
                  {selectedFiling.petitioner_name} vs {selectedFiling.respondent_name}
                </Typography>
              </Paper>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAdmitDialog(false)} disabled={processing}>
            Cancel
          </Button>
          <Button 
            onClick={handleAdmitCase} 
            variant="contained" 
            color="success"
            disabled={processing}
            startIcon={processing ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {processing ? 'Processing...' : 'Confirm Admission'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dismiss Case Dialog */}
      <Dialog open={dismissDialog} onClose={() => !processing && setDismissDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Dismiss Case Filing</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
              Please provide a reason for dismissing this case filing.
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={4}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="Enter rejection reason (e.g., 'Insufficient evidence', 'Lack of jurisdiction')..."
              variant="outlined"
              required
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDismissDialog(false)} disabled={processing}>
            Cancel
          </Button>
          <Button 
            onClick={handleDismissCase} 
            variant="contained" 
            color="error"
            disabled={processing || !rejectionReason.trim()}
            startIcon={processing ? <CircularProgress size={20} color="inherit" /> : null}
          >
            {processing ? 'Processing...' : 'Confirm Dismissal'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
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
  )
}
