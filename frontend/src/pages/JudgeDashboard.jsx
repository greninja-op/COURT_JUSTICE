import { useState, useEffect } from 'react'
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  List,
  ListItem,
  ListItemText,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material'
import api from '../api/axios' // Use API bridge

// 4. Judge Dashboard: "The Cockpit" - As per spec
export default function JudgeDashboard() {
  const [causeList, setCauseList] = useState([])
  const [selectedCase, setSelectedCase] = useState(null)
  const [caseDetails, setCaseDetails] = useState(null)
  const [actionDialog, setActionDialog] = useState({ open: false, action: '' })
  const [formData, setFormData] = useState({
    outcome: '',
    judge_notes: '',
    next_hearing_date: ''
  })

  useEffect(() => {
    fetchCauseList()
  }, [])

  const fetchCauseList = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('http://localhost:3000/api/judge/cause-list', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setCauseList(response.data.cause_list)
    } catch (error) {
      console.error('Error fetching cause list:', error)
    }
  }

  const fetchCaseDetails = async (caseId) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get(`http://localhost:3000/api/judge/case/${caseId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setCaseDetails(response.data)
      setSelectedCase(caseId)
    } catch (error) {
      console.error('Error fetching case details:', error)
    }
  }

  const handleAction = (action) => {
    setActionDialog({ open: true, action })
  }

  const submitAction = async () => {
    try {
      const token = localStorage.getItem('token')
      await axios.post('http://localhost:3000/api/judge/update-status', {
        case_id: selectedCase,
        action: actionDialog.action,
        ...formData
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      
      alert(`Case ${actionDialog.action} successfully`)
      setActionDialog({ open: false, action: '' })
      setFormData({ outcome: '', judge_notes: '', next_hearing_date: '' })
      fetchCauseList()
    } catch (error) {
      alert('Error: ' + (error.response?.data?.error || 'Unknown error'))
    }
  }

  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Judge's Cockpit
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Today's Cause List
        </Typography>

        {/* Split Screen Layout */}
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {/* Left Side (30%): The "Daily Cause List" */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ height: '70vh', overflow: 'auto' }}>
              <Box sx={{ p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Daily Cause List ({causeList.length} cases)
                </Typography>
                <List>
                  {causeList.map((caseItem) => (
                    <ListItem
                      key={caseItem.id}
                      button
                      selected={selectedCase === caseItem.id}
                      onClick={() => fetchCaseDetails(caseItem.id)}
                      sx={{
                        border: '1px solid #e0e0e0',
                        mb: 1,
                        borderRadius: 1,
                        bgcolor: selectedCase === caseItem.id ? '#e3f2fd' : 'white'
                      }}
                    >
                      <ListItemText
                        primary={caseItem.cnr_number}
                        secondary={
                          <>
                            <Typography variant="body2">
                              {caseItem.petitioner_name} vs {caseItem.respondent_name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Status: {caseItem.status}
                            </Typography>
                          </>
                        }
                      />
                    </ListItem>
                  ))}
                  {causeList.length === 0 && (
                    <Typography variant="body2" color="text.secondary" align="center">
                      No cases scheduled for today
                    </Typography>
                  )}
                </List>
              </Box>
            </Paper>
          </Grid>

          {/* Right Side (70%): PDF Viewer & Case Details */}
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ height: '70vh', overflow: 'auto' }}>
              <Box sx={{ p: 3 }}>
                {caseDetails ? (
                  <>
                    <Typography variant="h5" gutterBottom>
                      {caseDetails.case.cnr_number}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      <strong>Petitioner:</strong> {caseDetails.case.petitioner_name}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      <strong>Respondent:</strong> {caseDetails.case.respondent_name}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      <strong>Status:</strong> {caseDetails.case.status}
                    </Typography>
                    <Typography variant="body1" gutterBottom>
                      <strong>Filing Date:</strong> {new Date(caseDetails.case.filing_date).toLocaleDateString()}
                    </Typography>

                    <Box sx={{ mt: 3 }}>
                      <Typography variant="h6" gutterBottom>
                        Evidence Files
                      </Typography>
                      {caseDetails.evidence.map((file) => (
                        <Box key={file.id} sx={{ mb: 1 }}>
                          <Typography variant="body2">
                            📄 {file.file_name}
                          </Typography>
                        </Box>
                      ))}
                    </Box>

                    {caseDetails.case.judge_notes && (
                      <Box sx={{ mt: 3 }}>
                        <Typography variant="h6" gutterBottom>
                          Judge Notes
                        </Typography>
                        <Typography variant="body2">
                          {caseDetails.case.judge_notes}
                        </Typography>
                      </Box>
                    )}
                  </>
                ) : (
                  <Typography variant="body1" color="text.secondary" align="center">
                    Select a case from the list to view details
                  </Typography>
                )}
              </Box>
            </Paper>

            {/* Bottom Bar: "Quick Actions" */}
            {selectedCase && (
              <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                <Button 
                  variant="contained" 
                  color="warning"
                  onClick={() => handleAction('ADJOURN')}
                >
                  ADJOURN
                </Button>
                <Button 
                  variant="contained" 
                  color="success"
                  onClick={() => handleAction('DISPOSE')}
                >
                  DISPOSE
                </Button>
                <Button 
                  variant="contained" 
                  color="error"
                  onClick={() => handleAction('ISSUE_WARRANT')}
                >
                  ISSUE WARRANT
                </Button>
              </Box>
            )}
          </Grid>
        </Grid>
      </Box>

      {/* Action Dialog */}
      <Dialog open={actionDialog.open} onClose={() => setActionDialog({ open: false, action: '' })}>
        <DialogTitle>
          {actionDialog.action === 'ADJOURN' && 'Adjourn Case'}
          {actionDialog.action === 'DISPOSE' && 'Dispose Case'}
          {actionDialog.action === 'ISSUE_WARRANT' && 'Issue Warrant'}
        </DialogTitle>
        <DialogContent>
          {actionDialog.action === 'ADJOURN' && (
            <>
              <TextField
                fullWidth
                label="Next Hearing Date"
                type="date"
                value={formData.next_hearing_date}
                onChange={(e) => setFormData({...formData, next_hearing_date: e.target.value})}
                margin="normal"
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Judge Notes"
                multiline
                rows={3}
                value={formData.judge_notes}
                onChange={(e) => setFormData({...formData, judge_notes: e.target.value})}
                margin="normal"
              />
            </>
          )}
          {actionDialog.action === 'DISPOSE' && (
            <>
              <FormControl fullWidth margin="normal">
                <InputLabel>Outcome</InputLabel>
                <Select
                  value={formData.outcome}
                  onChange={(e) => setFormData({...formData, outcome: e.target.value})}
                >
                  <MenuItem value="ALLOWED">Allowed</MenuItem>
                  <MenuItem value="DISMISSED">Dismissed</MenuItem>
                  <MenuItem value="SETTLED">Settled</MenuItem>
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Judge Notes"
                multiline
                rows={3}
                value={formData.judge_notes}
                onChange={(e) => setFormData({...formData, judge_notes: e.target.value})}
                margin="normal"
              />
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setActionDialog({ open: false, action: '' })}>
            Cancel
          </Button>
          <Button onClick={submitAction} variant="contained">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}
