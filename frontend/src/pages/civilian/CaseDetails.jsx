import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box, Typography, Paper, Grid, Chip, Button, Divider,
  List, ListItem, ListItemText, ListItemIcon, CircularProgress, Card, CardContent
} from '@mui/material'
import {
  Description as DocIcon,
  Event as EventIcon,
  Gavel as GavelIcon,
  ArrowBack as BackIcon,
  CheckCircle as CheckIcon
} from '@mui/icons-material'
import api from '../../api/axios'

export default function CaseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [caseData, setCase] = useState(null)
  const [timeline, setTimeline] = useState([])
  const [documents, setDocuments] = useState([])
  const [hearings, setHearings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCaseDetails()
  }, [id])

  const fetchCaseDetails = async () => {
    try {
      const [caseRes, timelineRes, docsRes, hearingsRes] = await Promise.all([
        api.get(`/cases/${id}`),
        api.get(`/cases/${id}/timeline`).catch(() => ({ data: { timeline: [] } })),
        api.get(`/cases/${id}/documents`).catch(() => ({ data: { documents: [] } })),
        api.get(`/cases/${id}/hearings`).catch(() => ({ data: { hearings: [] } }))
      ])

      setCase(caseRes.data.case)
      setTimeline(timelineRes.data.timeline || [])
      setDocuments(docsRes.data.documents || [])
      setHearings(hearingsRes.data.hearings || [])
    } catch (error) {
      console.error('Error fetching case details:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (!caseData) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          Case not found
        </Typography>
        <Button onClick={() => navigate('/civilian/my-cases')} sx={{ mt: 2 }}>
          Back to Cases
        </Button>
      </Box>
    )
  }

  return (
    <Box>
      <Button
        startIcon={<BackIcon />}
        onClick={() => navigate('/civilian/my-cases')}
        sx={{ mb: 2 }}
      >
        Back to Cases
      </Button>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
          <Box>
            <Typography variant="h5" gutterBottom>
              {caseData.cnr_number}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Filed on {new Date(caseData.filing_date).toLocaleDateString()}
            </Typography>
          </Box>
          <Chip label={caseData.status} color="primary" />
        </Box>

        <Divider sx={{ my: 2 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">Petitioner</Typography>
            <Typography variant="body1">{caseData.petitioner_name}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">Respondent</Typography>
            <Typography variant="body1">{caseData.respondent_name}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">Case Type</Typography>
            <Typography variant="body1">{caseData.case_type || 'CIVIL'}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary">Outcome</Typography>
            <Typography variant="body1">{caseData.outcome || 'Pending'}</Typography>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3}>
        {/* Timeline */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <GavelIcon sx={{ mr: 1 }} />
              Case Timeline
            </Typography>
            {timeline.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                No timeline events yet
              </Typography>
            ) : (
              <Box>
                {timeline.map((event, index) => (
                  <Card key={index} variant="outlined" sx={{ mb: 2 }}>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <CheckIcon color="primary" sx={{ mr: 1 }} />
                        <Typography variant="subtitle2">{event.title}</Typography>
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {event.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(event.date).toLocaleDateString()}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Documents & Hearings */}
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <DocIcon sx={{ mr: 1 }} />
              Documents
            </Typography>
            {documents.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No documents uploaded yet
              </Typography>
            ) : (
              <List>
                {documents.map((doc, index) => (
                  <ListItem key={index}>
                    <ListItemIcon>
                      <DocIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary={doc.file_name}
                      secondary={`Uploaded on ${new Date(doc.uploaded_at).toLocaleDateString()}`}
                    />
                    <Button size="small">Download</Button>
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>

          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <EventIcon sx={{ mr: 1 }} />
              Hearing Schedule
            </Typography>
            {hearings.length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                No hearings scheduled yet
              </Typography>
            ) : (
              <List>
                {hearings.map((hearing, index) => (
                  <ListItem key={index}>
                    <ListItemText
                      primary={new Date(hearing.hearing_date).toLocaleDateString()}
                      secondary={hearing.notes || 'No notes'}
                    />
                  </ListItem>
                ))}
              </List>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
