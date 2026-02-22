import { AppBar, Toolbar, Typography, Button, Box, Chip } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import LogoutIcon from '@mui/icons-material/Logout'
import GavelIcon from '@mui/icons-material/Gavel'

const Navbar = () => {
  const navigate = useNavigate()
  const role = localStorage.getItem('role')
  const token = localStorage.getItem('token')

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  // Don't show navbar if not logged in
  if (!token) return null

  const getRoleColor = (role) => {
    const colors = {
      'JUDGE': 'error',
      'LAWYER': 'primary',
      'CIVILIAN': 'success',
      'ADMIN': 'warning'
    }
    return colors[role] || 'default'
  }

  const getRoleLabel = (role) => {
    const labels = {
      'JUDGE': '👨‍⚖️ Judge',
      'LAWYER': '⚖️ Lawyer',
      'CIVILIAN': '👤 Civilian',
      'ADMIN': '🔧 Admin'
    }
    return labels[role] || role
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <GavelIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Court Justice System
        </Typography>
        
        {role && (
          <Chip 
            label={getRoleLabel(role)} 
            color={getRoleColor(role)}
            sx={{ mr: 2 }}
          />
        )}
        
        <Button 
          color="inherit" 
          onClick={handleLogout}
          startIcon={<LogoutIcon />}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
