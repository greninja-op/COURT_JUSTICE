import { useState } from 'react'
import {
  Box, Typography, Table, TableBody, TableCell, TableHead, TableRow,
  Avatar, IconButton, TextField, MenuItem, InputAdornment, Snackbar, Alert
} from '@mui/material'
import {
  PersonAdd, Message, Visibility, Search, Send, Delete, Edit, Close
} from '@mui/icons-material'
import { C, G, FF, MONO, GlassCard, SectionHeader, StatusBadge, tableHeaderSx, tableCellSx } from './lawyerTheme'

const inputSx = {
  '& .MuiOutlinedInput-root': {
    fontFamily: FF, fontSize: '0.82rem', color: C.text, borderRadius: '12px', bgcolor: C.surface,
    '& fieldset': { borderColor: C.glassB }, '&:hover fieldset': { borderColor: `${C.p2}50` },
    '&.Mui-focused fieldset': { borderColor: C.p2 },
  },
  '& .MuiInputLabel-root': { fontFamily: FF, fontSize: '0.78rem', color: C.text3 },
  '& .MuiInputLabel-root.Mui-focused': { color: C.p2 },
}

const initialClients = [
  { id: 1, name: 'Amit Kumar', phone: '+91 98765 43210', email: 'amit.kumar@email.com', case: 'Property Dispute', caseId: 'PD 234/2025', status: 'Active', nextHearing: 'Feb 12, 2026', avatar: 'AK', address: '123 MG Road, Bangalore', feeStatus: 'Paid: 75%' },
  { id: 2, name: 'Priya Raj', phone: '+91 98765 43211', email: 'priya.raj@email.com', case: 'Divorce Petition', caseId: 'DP 567/2025', status: 'Active', nextHearing: 'Feb 15, 2026', avatar: 'PR', address: '456 Park Street, Mumbai', feeStatus: 'Paid: 50%' },
  { id: 3, name: 'Sarah Thomas', phone: '+91 98765 43212', email: 'sarah.thomas@email.com', case: 'Traffic Violation', caseId: 'TV 890/2024', status: 'Closed', nextHearing: 'Case Closed', avatar: 'ST', address: '789 Church Road, Delhi', feeStatus: 'Paid: 100%' },
]

const statusMap = { Active: { c: C.green, bg: C.greenBg }, Closed: { c: C.text3, bg: C.surface }, 'Pending Payment': { c: C.amber, bg: C.amberBg } }

export default function Clients() {
  const [clients, setClients] = useState(initialClients)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
  const [newClient, setNewClient] = useState({ name: '', phone: '', email: '', caseType: 'Civil', status: 'Active' })
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])

  const filtered = clients.filter(c => {
    const s = searchQuery.toLowerCase()
    const ms = c.name.toLowerCase().includes(s) || c.caseId.toLowerCase().includes(s)
    const mf = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase()
    return ms && mf
  })

  const handleAdd = () => {
    if (!newClient.name || !newClient.phone) { setSnackbar({ open: true, message: 'Fill required fields', severity: 'error' }); return }
    const initials = newClient.name.split(' ').map(n => n[0]).join('').toUpperCase()
    setClients([...clients, { id: Date.now(), name: newClient.name, phone: newClient.phone, email: newClient.email, case: newClient.caseType, caseId: `${newClient.caseType.substring(0,2).toUpperCase()} ${Math.floor(Math.random()*900)+100}/2026`, status: newClient.status, nextHearing: 'To be scheduled', avatar: initials, address: 'N/A', feeStatus: 'Paid: 0%' }])
    setAddOpen(false); setNewClient({ name: '', phone: '', email: '', caseType: 'Civil', status: 'Active' })
    setSnackbar({ open: true, message: 'Client added!', severity: 'success' })
  }

  const handleSaveEdit = () => {
    if (!newClient.name || !newClient.phone) { setSnackbar({ open: true, message: 'Fill required fields', severity: 'error' }); return }
    setClients(clients.map(c => c.id === selected.id ? { ...c, name: newClient.name, phone: newClient.phone, email: newClient.email, case: newClient.caseType, status: newClient.status, avatar: newClient.name.split(' ').map(n=>n[0]).join('').toUpperCase() } : c))
    setEditOpen(false); setSnackbar({ open: true, message: 'Client updated!', severity: 'success' })
  }

  const handleDelete = () => {
    setClients(clients.filter(c => c.id !== selected.id))
    setDeleteOpen(false); setSnackbar({ open: true, message: 'Client removed!', severity: 'success' })
  }

  const handleSendMsg = () => {
    if (!chatMessage.trim()) return
    setChatHistory([...chatHistory, { sender: 'lawyer', message: chatMessage, time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) }])
    setChatMessage('')
  }

  const openChat = (c) => {
    setSelected(c); setChatHistory([
      { sender: 'client', message: 'Any update sir?', time: '10:30 AM' },
      { sender: 'lawyer', message: 'Hearing is tomorrow at 2 PM.', time: '10:35 AM' },
    ]); setChatOpen(true)
  }

  const ClientFormFields = () => (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField fullWidth label="Full Name *" size="small" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} sx={inputSx} />
      <TextField fullWidth label="Phone *" size="small" value={newClient.phone} onChange={e => setNewClient({...newClient, phone: e.target.value})} sx={inputSx} />
      <TextField fullWidth label="Email" size="small" value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} sx={inputSx} />
      <TextField select fullWidth label="Case Type" size="small" value={newClient.caseType} onChange={e => setNewClient({...newClient, caseType: e.target.value})} sx={inputSx}
        SelectProps={{ MenuProps: { PaperProps: { sx: { bgcolor: '#250210', border: `1px solid ${C.glassB}`, borderRadius: '12px', '& .MuiMenuItem-root': { fontFamily: FF, fontSize: '0.82rem', color: C.text2, borderRadius: '8px', mx: 0.5, '&:hover': { bgcolor: C.violetBg, color: C.p2 }, '&.Mui-selected': { bgcolor: C.violetBg, color: C.p2 } } } } } }}>
        {['Civil', 'Criminal', 'Family', 'Property'].map(t => <MenuItem key={t} value={t} sx={{ fontFamily: FF }}>{t}</MenuItem>)}
      </TextField>
    </Box>
  )

  const Overlay = ({ open, onClose, title, children }) => open ? (
    <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', zIndex: 1300, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={onClose}>
      <GlassCard sx={{ width: 480, maxHeight: '80vh', overflow: 'auto', p: 0, animation: 'jScaleIn 0.3s ease both', background: 'rgba(30,5,15,0.92)', border: `1px solid ${C.glassB}` }} hover={false} onClick={e => e.stopPropagation()}>
        <Box sx={{ px: 3, py: 2, borderBottom: `1px solid ${C.glassB}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.95rem', fontWeight: 700, color: C.text }}>{title}</Typography>
          <IconButton onClick={onClose} sx={{ color: C.text3 }}><Close sx={{ fontSize: 18 }} /></IconButton>
        </Box>
        <Box sx={{ p: 3 }}>{children}</Box>
      </GlassCard>
    </Box>
  ) : null

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
        <SectionHeader label="Client Management" title="Client Registry" />
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
          <StatusBadge label={`${clients.length} total`} color={C.p2} bg={C.violetBg} />
          <Box onClick={() => { setNewClient({ name: '', phone: '', email: '', caseType: 'Civil', status: 'Active' }); setAddOpen(true) }} sx={{
            px: 2, py: 0.8, borderRadius: '10px', cursor: 'pointer',
            background: G.primary, display: 'flex', alignItems: 'center', gap: 0.5,
            transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)', boxShadow: `0 4px 15px ${C.p1}40` },
          }}>
            <PersonAdd sx={{ fontSize: 16, color: '#fff' }} />
            <Typography sx={{ fontFamily: FF, fontSize: '0.75rem', fontWeight: 600, color: '#fff' }}>Add Client</Typography>
          </Box>
        </Box>
      </Box>

      {/* Search */}
      <GlassCard sx={{ p: 2, mb: 2.5 }} delay={0.1} hover={false}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField fullWidth placeholder="Search client or case ID..." size="small" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} sx={{ ...inputSx, flex: 1 }}
            InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 18, color: C.text3 }} /></InputAdornment> }}
          />
          <TextField select label="Status" size="small" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} sx={{ ...inputSx, minWidth: 160 }}
            SelectProps={{ MenuProps: { PaperProps: { sx: { bgcolor: '#250210', border: `1px solid ${C.glassB}`, borderRadius: '12px', '& .MuiMenuItem-root': { fontFamily: FF, fontSize: '0.82rem', color: C.text2, borderRadius: '8px', mx: 0.5, '&:hover': { bgcolor: C.violetBg, color: C.p2 }, '&.Mui-selected': { bgcolor: C.violetBg, color: C.p2 } } } } } }}>
            {['all', 'active', 'closed', 'pending payment'].map(s => <MenuItem key={s} value={s} sx={{ fontFamily: FF, fontSize: '0.82rem', textTransform: 'capitalize' }}>{s === 'all' ? 'All Status' : s}</MenuItem>)}
          </TextField>
        </Box>
      </GlassCard>

      {/* Table */}
      <GlassCard sx={{ p: 0, overflow: 'hidden' }} delay={0.2}>
        <Table size="small">
          <TableHead>
            <TableRow>
              {['Client', 'Case', 'Status', 'Next Hearing', 'Actions'].map(h => (
                <TableCell key={h} sx={tableHeaderSx}>{h}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={5} sx={{ ...tableCellSx, textAlign: 'center', py: 6 }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text3 }}>No clients found</Typography>
              </TableCell></TableRow>
            ) : filtered.map(c => (
              <TableRow key={c.id} sx={{ '&:hover': { bgcolor: C.surfaceH } }}>
                <TableCell sx={tableCellSx}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar sx={{ width: 36, height: 36, background: G.primary, fontFamily: FF, fontSize: '0.72rem', fontWeight: 700 }}>{c.avatar}</Avatar>
                    <Box>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: C.text }}>{c.name}</Typography>
                      <Typography sx={{ fontFamily: FF, fontSize: '0.68rem', color: C.text3 }}>{c.phone}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell sx={tableCellSx}>
                  <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text }}>{c.case}</Typography>
                  <Typography sx={{ fontFamily: MONO, fontSize: '0.68rem', color: C.text3 }}>{c.caseId}</Typography>
                </TableCell>
                <TableCell sx={tableCellSx}>
                  <StatusBadge label={c.status} color={statusMap[c.status]?.c || C.text3} bg={statusMap[c.status]?.bg || C.surface} />
                </TableCell>
                <TableCell sx={{ ...tableCellSx, color: c.status === 'Closed' ? C.text3 : C.text }}>{c.nextHearing}</TableCell>
                <TableCell sx={tableCellSx}>
                  <Box sx={{ display: 'flex', gap: 0.3 }}>
                    <IconButton size="small" onClick={() => { setSelected(c); setProfileOpen(true) }} sx={{ color: C.p2 }}><Visibility sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" onClick={() => openChat(c)} sx={{ color: C.sky }}><Message sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" onClick={() => { setSelected(c); setNewClient({ name: c.name, phone: c.phone, email: c.email, caseType: c.case, status: c.status }); setEditOpen(true) }} sx={{ color: C.amber }}><Edit sx={{ fontSize: 16 }} /></IconButton>
                    <IconButton size="small" onClick={() => { setSelected(c); setDeleteOpen(true) }} sx={{ color: C.red }}><Delete sx={{ fontSize: 16 }} /></IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </GlassCard>

      {/* Add Client */}
      <Overlay open={addOpen} onClose={() => setAddOpen(false)} title="Add New Client">
        <ClientFormFields />
        <Box onClick={handleAdd} sx={{ mt: 2.5, py: 1, borderRadius: '12px', cursor: 'pointer', background: G.primary, textAlign: 'center', transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' } }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>Add Client</Typography>
        </Box>
      </Overlay>

      {/* Edit Client */}
      <Overlay open={editOpen} onClose={() => setEditOpen(false)} title="Edit Client">
        <ClientFormFields />
        <Box onClick={handleSaveEdit} sx={{ mt: 2.5, py: 1, borderRadius: '12px', cursor: 'pointer', background: G.primary, textAlign: 'center', transition: 'all 0.25s', '&:hover': { transform: 'translateY(-1px)' } }}>
          <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', fontWeight: 600, color: '#fff' }}>Save Changes</Typography>
        </Box>
      </Overlay>

      {/* Profile */}
      <Overlay open={profileOpen} onClose={() => setProfileOpen(false)} title="Client Profile">
        {selected && (
          <Box>
            <Box sx={{ textAlign: 'center', mb: 3 }}>
              <Avatar sx={{ width: 56, height: 56, mx: 'auto', mb: 1.5, background: G.primary, fontFamily: FF, fontSize: '1.2rem', fontWeight: 700 }}>{selected.avatar}</Avatar>
              <Typography sx={{ fontFamily: FF, fontSize: '1rem', fontWeight: 700, color: C.text }}>{selected.name}</Typography>
              <StatusBadge label={selected.status} color={statusMap[selected.status]?.c || C.text3} bg={statusMap[selected.status]?.bg || C.surface} />
            </Box>
            {[
              { label: 'Email', value: selected.email },
              { label: 'Phone', value: selected.phone },
              { label: 'Address', value: selected.address },
              { label: 'Case', value: `${selected.case} (${selected.caseId})` },
              { label: 'Next Hearing', value: selected.nextHearing },
              { label: 'Fee Status', value: selected.feeStatus },
            ].map(row => (
              <Box key={row.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, px: 1.5, mb: 0.5, borderRadius: '12px', bgcolor: C.surface, '&:hover': { bgcolor: C.surfaceH } }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.72rem', fontWeight: 600, color: C.text3, textTransform: 'uppercase' }}>{row.label}</Typography>
                <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text }}>{row.value}</Typography>
              </Box>
            ))}
          </Box>
        )}
      </Overlay>

      {/* Chat */}
      <Overlay open={chatOpen} onClose={() => setChatOpen(false)} title={`Chat — ${selected?.name}`}>
        <Box sx={{ maxHeight: 300, overflow: 'auto', mb: 2 }}>
          {chatHistory.map((msg, i) => (
            <Box key={i} sx={{ display: 'flex', justifyContent: msg.sender === 'lawyer' ? 'flex-end' : 'flex-start', mb: 1 }}>
              <Box sx={{ maxWidth: '70%', px: 2, py: 1, borderRadius: '12px', bgcolor: msg.sender === 'lawyer' ? C.violetBg : C.surface }}>
                <Typography sx={{ fontFamily: FF, fontSize: '0.82rem', color: C.text }}>{msg.message}</Typography>
                <Typography sx={{ fontFamily: MONO, fontSize: '0.6rem', color: C.text3, mt: 0.3 }}>{msg.time}</Typography>
              </Box>
            </Box>
          ))}
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField fullWidth size="small" placeholder="Type message..." value={chatMessage} onChange={e => setChatMessage(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSendMsg()} sx={inputSx} />
          <IconButton onClick={handleSendMsg} sx={{ bgcolor: G.primary, color: '#fff', borderRadius: '12px', '&:hover': { bgcolor: C.p1 } }}>
            <Send sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      </Overlay>

      {/* Delete Confirm */}
      <Overlay open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Confirm Delete">
        <Typography sx={{ fontFamily: FF, fontSize: '0.85rem', color: C.text, mb: 2.5 }}>
          Remove <strong>{selected?.name}</strong> from your client registry?
        </Typography>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Box onClick={() => setDeleteOpen(false)} sx={{ flex: 1, py: 1, borderRadius: '12px', cursor: 'pointer', bgcolor: C.surface, textAlign: 'center', '&:hover': { bgcolor: C.surfaceH } }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.text2 }}>Cancel</Typography>
          </Box>
          <Box onClick={handleDelete} sx={{ flex: 1, py: 1, borderRadius: '12px', cursor: 'pointer', bgcolor: C.redBg, border: '1px solid rgba(248,113,113,0.2)', textAlign: 'center', '&:hover': { bgcolor: 'rgba(248,113,113,0.18)' } }}>
            <Typography sx={{ fontFamily: FF, fontSize: '0.78rem', fontWeight: 600, color: C.red }}>Delete</Typography>
          </Box>
        </Box>
      </Overlay>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({...snackbar, open: false})}>
        <Alert severity={snackbar.severity} sx={{ fontFamily: FF }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  )
}
