import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Box, Typography, Paper, Grid, Button, TextField, Select, MenuItem,
  FormControl, InputLabel, List, ListItem, ListItemButton, ListItemText,
  Divider, Chip
} from '@mui/material'
import {
  ArrowBack as BackIcon,
  Description as DocIcon,
  Image as ImageIcon,
  Verified as SignIcon
} from '@mui/icons-material'

// Mock Hearing Data
const mockHearingData = {
  caseId: "BA 567/2025",
  petitioner: "Sarah Thomas",
  respondent: "Circle Inspector, Kochi",
  courtHall: "Court Hall 4",
  documents: [
    { id: 1, title: "Bail Application (Main)", type: "pdf" },
    { id: 2, title: "Police FIR Report", type: "pdf" },
    { id: 3, title: "Medical Certificate", type: "image" }
  ],
  pastOrders: [
    { date: "2026-01-20", order: "Notice issued to Public Prosecutor. Case adjourned." },
    { date: "2026-01-28", order: "Prosecutor requested time to file counter. Granted." }
  ]
}

export default function Courtroom() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const hearingId = searchParams.get('hearing')
  
  const [selectedDoc, setSelectedDoc] = useState(mockHearingData.documents[0])
  const [todaysOrder, setTodaysOrder] = useState('')
  const [nextAction, setNextAction] = useState('Adjourn Case')
  const [nextDate, setNextDate] = useState('')

  const handleSignAndUpload = () => {
    if (!todaysOrder.trim()) {
      alert('Please write today\'s order before signing.')
      return
    }
    
    if (nextAction === 'Adjourn Case' && !nextDate) {
      alert('Please select next hearing date.')
      return
    }
    
    alert('Order digitally signed and uploaded successfully!')
    console.log({
      caseId: mockHearingData.caseId,
      order: todaysOrder,
      action: nextAction,
      nextDate: nextDate
    })
    
    navigate('/judge')
  }

  return (
    <Box>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography variant="h4" sx={{ color: 'error.main', fontWeight: 600 }}>
              Hearing Console
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {mockHearingData.courtHall} • Case: {mockHearingData.caseId}
            </Typography>
          </Box>
          <Button 
            startIcon={<BackIcon />} 
            onClick={() => navigate('/judge')}
            variant="outlined"
          >
            Exit Courtroom
          </Button>
        </Box>

        {/* Case Banner */}
        <Paper elevation={2} sx={{ p: 2, mb: 3, bgcolor: 'error.light', color: 'error.dark' }}>
          <Typography variant="h6" fontWeight="bold">
            {mockHearingData.petitioner} vs {mockHearingData.respondent}
          </Typography>
          <Typography variant="body2">
            Bail Application • {mockHearingData.caseId}
          </Typography>
        </Paper>

        {/* Split View - 50/50 Layout */}
        <Grid container spacing={3}>
          {/* Left Panel - Read-Only Case File */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
              {/* Header */}
              <Box sx={{ p: 2, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h6" fontWeight="bold">
                  Case Documents
                </Typography>
              </Box>

              {/* Document List */}
              <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                <List dense>
                  {mockHearingData.documents.map((doc) => (
                    <ListItem key={doc.id} disablePadding>
                      <ListItemButton
                        selected={selectedDoc.id === doc.id}
                        onClick={() => setSelectedDoc(doc)}
                        sx={{
                          borderRadius: 1,
                          mb: 0.5,
                          '&.Mui-selected': {
                            bgcolor: 'primary.light',
                            color: 'primary.contrastText'
                          }
                        }}
                      >
                        {doc.type === 'pdf' ? (
                          <DocIcon sx={{ mr: 1, fontSize: 20 }} />
                        ) : (
                          <ImageIcon sx={{ mr: 1, fontSize: 20 }} />
                        )}
                        <ListItemText 
                          primary={doc.title}
                          primaryTypographyProps={{ variant: 'body2' }}
                        />
                      </ListItemButton>
                    </ListItem>
                  ))}
                </List>
              </Box>

              {/* PDF Viewer Placeholder */}
              <Box 
                sx={{ 
                  flexGrow: 1, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  bgcolor: 'grey.200',
                  p: 3
                }}
              >
                <Box sx={{ textAlign: 'center' }}>
                  {selectedDoc.type === 'pdf' ? (
                    <DocIcon sx={{ fontSize: 80, color: 'grey.500', mb: 2 }} />
                  ) : (
                    <ImageIcon sx={{ fontSize: 80, color: 'grey.500', mb: 2 }} />
                  )}
                  <Typography variant="h6" color="text.secondary">
                    PDF Viewer: {selectedDoc.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Document preview would appear here
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>

          {/* Right Panel - Judicial Action */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
              {/* Header */}
              <Box sx={{ p: 2, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider' }}>
                <Typography variant="h6" fontWeight="bold">
                  Judicial Action
                </Typography>
              </Box>

              {/* Content - Scrollable */}
              <Box sx={{ flexGrow: 1, overflow: 'auto', p: 3 }}>
                {/* History Section */}
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  History
                </Typography>
                <Paper variant="outlined" sx={{ p: 2, mb: 3, maxHeight: 150, overflow: 'auto', bgcolor: 'grey.50' }}>
                  {mockHearingData.pastOrders.map((order, index) => (
                    <Box key={index} sx={{ mb: 2 }}>
                      <Chip 
                        label={new Date(order.date).toLocaleDateString()} 
                        size="small" 
                        color="primary"
                        sx={{ mb: 0.5 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {order.order}
                      </Typography>
                      {index < mockHearingData.pastOrders.length - 1 && (
                        <Divider sx={{ mt: 1 }} />
                      )}
                    </Box>
                  ))}
                </Paper>

                {/* Today's Order */}
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Today's Order
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  value={todaysOrder}
                  onChange={(e) => setTodaysOrder(e.target.value)}
                  placeholder="Type the daily order here..."
                  variant="outlined"
                  sx={{ mb: 3 }}
                />

                {/* Next Action */}
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Next Action
                </Typography>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Select Action</InputLabel>
                  <Select
                    value={nextAction}
                    label="Select Action"
                    onChange={(e) => setNextAction(e.target.value)}
                  >
                    <MenuItem value="Adjourn Case">Adjourn Case</MenuItem>
                    <MenuItem value="Grant Bail">Grant Bail</MenuItem>
                    <MenuItem value="Dismiss Case">Dismiss Case</MenuItem>
                    <MenuItem value="Reserve Judgment">Reserve Judgment</MenuItem>
                  </Select>
                </FormControl>

                {/* Next Date - Only show if Adjourn Case */}
                {nextAction === 'Adjourn Case' && (
                  <>
                    <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                      Next Hearing Date
                    </Typography>
                    <TextField
                      type="date"
                      fullWidth
                      value={nextDate}
                      onChange={(e) => setNextDate(e.target.value)}
                      InputLabelProps={{ shrink: true }}
                      variant="outlined"
                    />
                  </>
                )}
              </Box>

              {/* Footer - Sign Button */}
              <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  startIcon={<SignIcon />}
                  onClick={handleSignAndUpload}
                  sx={{ fontWeight: 'bold' }}
                >
                  Digitally Sign & Upload Order
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
  )
}
