import { useState } from 'react'
import {
  Box, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Avatar, Chip, IconButton, Button, TextField,
  MenuItem, Select, FormControl, InputLabel, Badge, Dialog, DialogTitle,
  DialogContent, DialogActions, Snackbar, Alert, List, ListItem, ListItemText,
  Divider, InputAdornment
} from '@mui/material'
import {
  PersonAdd as AddIcon,
  Message as MessageIcon,
  Visibility as ViewIcon,
  Search as SearchIcon,
  Send as SendIcon,
  Delete as DeleteIcon,
  Edit as EditIcon
} from '@mui/icons-material'

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  
  // Modal states
  const [addClientOpen, setAddClientOpen] = useState(false)
  const [editClientOpen, setEditClientOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState(null)
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false)
  const [clientToDelete, setClientToDelete] = useState(null)
  
  // Snackbar state
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
  
  // New client form state
  const [newClient, setNewClient] = useState({
    name: '',
    phone: '',
    email: '',
    caseType: 'Civil',
    status: 'Active'
  })
  
  // Chat state
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])

  // Mock data
  const initialClients = [
    {
      id: 1,
      name: 'Amit Kumar',
      phone: '+91 98765 43210',
      email: 'amit.kumar@email.com',
      case: 'Property Dispute',
      caseId: 'PD 234/2025',
      status: 'Active',
      nextHearing: 'Feb 12, 2026',
      avatar: 'AK',
      address: '123 MG Road, Bangalore',
      feeStatus: 'Paid: 75%'
    },
    {
      id: 2,
      name: 'Priya Raj',
      phone: '+91 98765 43211',
      email: 'priya.raj@email.com',
      case: 'Divorce Petition',
      caseId: 'DP 567/2025',
      status: 'Active',
      nextHearing: 'Feb 15, 2026',
      avatar: 'PR',
      address: '456 Park Street, Mumbai',
      feeStatus: 'Paid: 50%'
    },
    {
      id: 3,
      name: 'Sarah Thomas',
      phone: '+91 98765 43212',
      email: 'sarah.thomas@email.com',
      case: 'Traffic Violation',
      caseId: 'TV 890/2024',
      status: 'Closed',
      nextHearing: 'Case Closed',
      avatar: 'ST',
      address: '789 Church Road, Delhi',
      feeStatus: 'Paid: 100%'
    }
  ]

  const [clients, setClients] = useState(initialClients)

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'active': return 'success'
      case 'closed': return 'default'
      case 'pending payment': return 'warning'
      default: return 'default'
    }
  }

  const getAvatarColor = (name) => {
    const colors = ['#1976d2', '#388e3c', '#d32f2f', '#f57c00', '#7b1fa2']
    const index = name.charCodeAt(0) % colors.length
    return colors[index]
  }

  const filteredClients = clients.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.caseId.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = 
      statusFilter === 'all' || 
      client.status.toLowerCase() === statusFilter.toLowerCase()
    
    return matchesSearch && matchesStatus
  })

  // Add Client Handler
  const handleAddClient = () => {
    if (!newClient.name || !newClient.phone) {
      setSnackbar({ open: true, message: 'Please fill in all required fields', severity: 'error' })
      return
    }

    const initials = newClient.name.split(' ').map(n => n[0]).join('').toUpperCase()
    const newId = Math.max(...clients.map(c => c.id)) + 1
    
    const clientToAdd = {
      id: newId,
      name: newClient.name,
      phone: newClient.phone,
      email: newClient.email || `${newClient.name.toLowerCase().replace(' ', '.')}@email.com`,
      case: newClient.caseType,
      caseId: `${newClient.caseType.substring(0, 2).toUpperCase()} ${Math.floor(Math.random() * 900) + 100}/2026`,
      status: newClient.status,
      nextHearing: 'To be scheduled',
      avatar: initials,
      address: 'Address not provided',
      feeStatus: 'Paid: 0%'
    }

    setClients([...clients, clientToAdd])
    setAddClientOpen(false)
    setNewClient({ name: '', phone: '', email: '', caseType: 'Civil', status: 'Active' })
    setSnackbar({ open: true, message: 'Client added successfully!', severity: 'success' })
  }

  // Message Handler
  const handleOpenChat = (client) => {
    setSelectedClient(client)
    setChatHistory([
      { sender: 'client', message: 'Any update sir?', time: '10:30 AM' },
      { sender: 'lawyer', message: 'Hearing is tomorrow at 2 PM.', time: '10:35 AM' },
      { sender: 'client', message: 'Thank you for the update!', time: '10:36 AM' }
    ])
    setChatOpen(true)
  }

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return

    setChatHistory([...chatHistory, {
      sender: 'lawyer',
      message: chatMessage,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }])
    
    setChatMessage('')
    setSnackbar({ open: true, message: 'Message sent!', severity: 'success' })
  }

  // View Profile Handler
  const handleViewProfile = (client) => {
    setSelectedClient(client)
    setProfileOpen(true)
  }

  // Edit Client Handler
  const handleEditClient = (client) => {
    setSelectedClient(client)
    setNewClient({
      name: client.name,
      phone: client.phone,
      email: client.email,
      caseType: client.case,
      status: client.status
    })
    setEditClientOpen(true)
  }

  const handleSaveEdit = () => {
    if (!newClient.name || !newClient.phone) {
      setSnackbar({ open: true, message: 'Please fill in all required fields', severity: 'error' })
      return
    }

    const updatedClients = clients.map(client => {
      if (client.id === selectedClient.id) {
        return {
          ...client,
          name: newClient.name,
          phone: newClient.phone,
          email: newClient.email,
          case: newClient.caseType,
          status: newClient.status,
          avatar: newClient.name.split(' ').map(n => n[0]).join('').toUpperCase()
        }
      }
      return client
    })

    setClients(updatedClients)
    setEditClientOpen(false)
    setNewClient({ name: '', phone: '', email: '', caseType: 'Civil', status: 'Active' })
    setSnackbar({ open: true, message: 'Client updated successfully!', severity: 'success' })
  }

  // Delete Client Handler
  const handleDeleteClick = (client) => {
    setClientToDelete(client)
    setDeleteConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    setClients(clients.filter(c => c.id !== clientToDelete.id))
    setDeleteConfirmOpen(false)
    setClientToDelete(null)
    setSnackbar({ open: true, message: 'Client removed successfully!', severity: 'success' })
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Client Registry
          </Typography>
          <Badge 
            badgeContent={clients.length} 
            color="primary"
            sx={{ 
              '& .MuiBadge-badge': { 
                fontSize: '1rem', 
                height: 28, 
                minWidth: 28,
                borderRadius: 2
              } 
            }}
          >
            <Typography variant="body1" color="text.secondary" sx={{ pr: 4 }}>
              Total Clients
            </Typography>
          </Badge>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setAddClientOpen(true)}
          sx={{ bgcolor: '#1976d2' }}
        >
          Add New Client
        </Button>
      </Box>

      {/* Search & Filter Bar */}
      <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <TextField
            fullWidth
            placeholder="Search client name or case ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />
            }}
            sx={{ flex: 1 }}
          />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="closed">Closed</MenuItem>
              <MenuItem value="pending payment">Pending Payment</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Client Table */}
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: '#f5f5f5' }}>
              <TableCell><strong>Client Name</strong></TableCell>
              <TableCell><strong>Associated Case</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Next Hearing</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredClients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">
                    No clients found matching your search criteria
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredClients.map((client) => (
                <TableRow 
                  key={client.id}
                  sx={{ 
                    '&:hover': { bgcolor: '#f9f9f9' },
                    transition: 'background-color 0.2s'
                  }}
                >
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar 
                        sx={{ 
                          bgcolor: getAvatarColor(client.name),
                          width: 48,
                          height: 48,
                          fontWeight: 'bold'
                        }}
                      >
                        {client.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="body1" fontWeight="bold">
                          {client.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {client.phone}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1">
                      {client.case}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {client.caseId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={client.status}
                      color={getStatusColor(client.status)}
                      size="small"
                      sx={{ fontWeight: 'bold' }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography 
                      variant="body2"
                      color={client.status === 'Closed' ? 'text.secondary' : 'text.primary'}
                    >
                      {client.nextHearing}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleOpenChat(client)}
                        title="Send Message"
                      >
                        <MessageIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="info"
                        onClick={() => handleViewProfile(client)}
                        title="View Profile"
                      >
                        <ViewIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="warning"
                        onClick={() => handleEditClient(client)}
                        title="Edit Client"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteClick(client)}
                        title="Delete Client"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Client Modal */}
      <Dialog open={addClientOpen} onClose={() => setAddClientOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Client</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              label="Name *"
              fullWidth
              value={newClient.name}
              onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
            />
            <TextField
              label="Phone Number *"
              fullWidth
              value={newClient.phone}
              onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
            />
            <TextField
              label="Email"
              fullWidth
              value={newClient.email}
              onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
            />
            <FormControl fullWidth>
              <InputLabel>Case Type</InputLabel>
              <Select
                value={newClient.caseType}
                label="Case Type"
                onChange={(e) => setNewClient({ ...newClient, caseType: e.target.value })}
              >
                <MenuItem value="Criminal">Criminal</MenuItem>
                <MenuItem value="Civil">Civil</MenuItem>
                <MenuItem value="Family">Family</MenuItem>
                <MenuItem value="Property">Property</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={newClient.status}
                label="Status"
                onChange={(e) => setNewClient({ ...newClient, status: e.target.value })}
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Pending Payment">Pending Payment</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddClientOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddClient}>Save Client</Button>
        </DialogActions>
      </Dialog>

      {/* Chat Modal */}
      <Dialog open={chatOpen} onClose={() => setChatOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Chat with {selectedClient?.name}
        </DialogTitle>
        <DialogContent dividers sx={{ height: 400 }}>
          <List>
            {chatHistory.map((msg, index) => (
              <ListItem 
                key={index}
                sx={{
                  justifyContent: msg.sender === 'lawyer' ? 'flex-end' : 'flex-start',
                  mb: 1
                }}
              >
                <Paper
                  elevation={1}
                  sx={{
                    p: 1.5,
                    maxWidth: '70%',
                    bgcolor: msg.sender === 'lawyer' ? '#1976d2' : '#f5f5f5',
                    color: msg.sender === 'lawyer' ? 'white' : 'text.primary'
                  }}
                >
                  <Typography variant="body2">{msg.message}</Typography>
                  <Typography variant="caption" sx={{ opacity: 0.7 }}>
                    {msg.time}
                  </Typography>
                </Paper>
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <TextField
            fullWidth
            placeholder="Type your message..."
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton color="primary" onClick={handleSendMessage}>
                    <SendIcon />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </DialogActions>
      </Dialog>

      {/* View Profile Modal */}
      <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar 
              sx={{ 
                bgcolor: selectedClient ? getAvatarColor(selectedClient.name) : '#1976d2',
                width: 56,
                height: 56,
                fontSize: '1.5rem'
              }}
            >
              {selectedClient?.avatar}
            </Avatar>
            <Box>
              <Typography variant="h6">{selectedClient?.name}</Typography>
              <Chip 
                label={selectedClient?.status}
                color={getStatusColor(selectedClient?.status || '')}
                size="small"
              />
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          {selectedClient && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="caption" color="text.secondary">Phone Number</Typography>
                <Typography variant="body1">{selectedClient.phone}</Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" color="text.secondary">Email Address</Typography>
                <Typography variant="body1">{selectedClient.email}</Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" color="text.secondary">Address</Typography>
                <Typography variant="body1">{selectedClient.address}</Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" color="text.secondary">Associated Case</Typography>
                <Typography variant="body1">{selectedClient.case}</Typography>
                <Typography variant="body2" color="text.secondary">{selectedClient.caseId}</Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" color="text.secondary">Next Hearing</Typography>
                <Typography variant="body1">{selectedClient.nextHearing}</Typography>
              </Box>
              <Divider />
              <Box>
                <Typography variant="caption" color="text.secondary">Case Fee Status</Typography>
                <Typography variant="body1" color="primary" fontWeight="bold">
                  {selectedClient.feeStatus}
                </Typography>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProfileOpen(false)}>Close</Button>
          <Button variant="contained" startIcon={<MessageIcon />} onClick={() => {
            setProfileOpen(false)
            handleOpenChat(selectedClient)
          }}>
            Send Message
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit Client Modal */}
      <Dialog open={editClientOpen} onClose={() => setEditClientOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Client Information</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              label="Name *"
              fullWidth
              value={newClient.name}
              onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
            />
            <TextField
              label="Phone Number *"
              fullWidth
              value={newClient.phone}
              onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
            />
            <TextField
              label="Email"
              fullWidth
              value={newClient.email}
              onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
            />
            <FormControl fullWidth>
              <InputLabel>Case Type</InputLabel>
              <Select
                value={newClient.caseType}
                label="Case Type"
                onChange={(e) => setNewClient({ ...newClient, caseType: e.target.value })}
              >
                <MenuItem value="Criminal">Criminal</MenuItem>
                <MenuItem value="Civil">Civil</MenuItem>
                <MenuItem value="Family">Family</MenuItem>
                <MenuItem value="Property">Property</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={newClient.status}
                label="Status"
                onChange={(e) => setNewClient({ ...newClient, status: e.target.value })}
              >
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Closed">Closed</MenuItem>
                <MenuItem value="Pending Payment">Pending Payment</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => {
            setEditClientOpen(false)
            setNewClient({ name: '', phone: '', email: '', caseType: 'Civil', status: 'Active' })
          }}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveEdit}>Save Changes</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to remove <strong>{clientToDelete?.name}</strong> from your client registry?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleConfirmDelete}>
            Delete Client
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} onClose={() => setSnackbar({ ...snackbar, open: false })}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}
