import { useState, useEffect } from 'react'
import {
  Box, Typography, Paper, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Button, Chip,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField
} from '@mui/material'
import api from '../../api/axios'

export default function PendingLawyers() {
  const [lawyers, setLawyers] = useState([])
  const [selectedLawyer, setSelectedLawyer] = useState(null)
  const [reviewDialog, setReviewDialog] = useState(false)
  const [rejectReason, setRejectReason] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPendingLawyers()
  }, [])

  const fetchPendingLawyers = async () => {
    try {
      const response = await api.get('/admin/pending-lawyers')
      setLawyers(response.data.lawyers || [])
    } catch (error) {
      console.error('Error fetching pending lawyers:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReview = (lawyer) => {
    setSelectedLawyer(lawyer)
    setReviewDialog(true)
  }

  const handleApprove = async () => {
    try {
      await api.put(`/admin/verify-lawyer/${selectedLawyer.id}`, { status: 'VERIFIED' })
      alert('Lawyer approved successfully')
      setReviewDialog(false)
      fetchPendingLawyers()
    } catch (error) {
      alert('Error approving lawyer: ' + error.message)
    }
  }

  const handleReject = async () => {
    try {
      await api.put(`/admin/verify-lawyer/${selectedLawyer.id}`, { 
        status: 'REJECTED',
        reason: rejectReason
      })
      alert('Lawyer registration rejected')
      setReviewDialog(false)
      setRejectReason('')
      fetchPendingLawyers()
    } catch (error) {
      alert('Error rejecting lawyer: ' + error.message)
    }
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Pending Lawyer Approvals
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        Verify Bar Council IDs and approve lawyer registrations
      </Typography>

      <Paper elevation={2} sx={{ p: 3 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Bar Council ID</TableCell>
                <TableCell>Registration Date</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">Loading...</TableCell>
                </TableRow>
              ) : lawyers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    <Box sx={{ py: 4 }}>
                      <Typography variant="body1" color="text.secondary">
                        No pending lawyer approvals
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                lawyers.map((lawyer) => (
                  <TableRow key={lawyer.id} hover>
                    <TableCell>{lawyer.full_name}</TableCell>
                    <TableCell>{lawyer.email}</TableCell>
                    <TableCell>{lawyer.bar_council_id}</TableCell>
                    <TableCell>
                      {new Date(lawyer.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Chip label="PENDING" size="small" color="warning" />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="contained"
                        onClick={() => handleReview(lawyer)}
                      >
                        Review
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Review Dialog */}
      <Dialog open={reviewDialog} onClose={() => setReviewDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Review Lawyer Registration</DialogTitle>
        <DialogContent>
          {selectedLawyer && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>Name</Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>{selectedLawyer.full_name}</Typography>
              
              <Typography variant="subtitle2" gutterBottom>Email</Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>{selectedLawyer.email}</Typography>
              
              <Typography variant="subtitle2" gutterBottom>Bar Council ID</Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>{selectedLawyer.bar_council_id}</Typography>

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Rejection Reason (if rejecting)"
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                sx={{ mt: 2 }}
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialog(false)}>Cancel</Button>
          <Button onClick={handleReject} color="error" disabled={!rejectReason}>
            Reject
          </Button>
          <Button onClick={handleApprove} variant="contained" color="success">
            Approve
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
