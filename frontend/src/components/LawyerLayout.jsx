import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
  Box, Drawer, AppBar, Toolbar, List, Typography, Divider, IconButton,
  ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar, Badge
} from '@mui/material'
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Gavel as GavelIcon,
  FolderOpen as FolderIcon,
  People as PeopleIcon,
  CalendarMonth as CalendarIcon,
  Person as PersonIcon,
  Logout as LogoutIcon,
  Add as AddIcon,
  Notifications as NotificationsIcon,
  Scanner as ScannerIcon,
  AutoAwesome as AIIcon
} from '@mui/icons-material'

const drawerWidth = 260

export default function LawyerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleLogout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/lawyer' },
    { text: 'My Docket', icon: <FolderIcon />, path: '/lawyer/docket' },
    { text: 'File New Case', icon: <AddIcon />, path: '/lawyer/file-case', primary: true },
    { text: 'Clients', icon: <PeopleIcon />, path: '/lawyer/clients' },
    { text: 'Calendar', icon: <CalendarIcon />, path: '/lawyer/calendar' },
    { text: 'OCR Scanner', icon: <ScannerIcon />, path: '/lawyer/ocr-scanner', ai: true },
    { text: 'Template Builder', icon: <AIIcon />, path: '/lawyer/template-builder', ai: true },
    { text: 'Profile', icon: <PersonIcon />, path: '/lawyer/profile' },
  ]

  const drawer = (
    <Box>
      <Toolbar sx={{ bgcolor: 'primary.main', color: 'white' }}>
        <GavelIcon sx={{ mr: 1 }} />
        <Typography variant="h6" noWrap>
          Court Justice
        </Typography>
      </Toolbar>
      <Divider />
      
      {/* User Info */}
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Avatar sx={{ width: 56, height: 56, mx: 'auto', mb: 1, bgcolor: 'secondary.main' }}>
          {user.full_name?.charAt(0) || 'L'}
        </Avatar>
        <Typography variant="subtitle1" fontWeight="bold">
          {user.full_name || 'Lawyer'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Advocate
        </Typography>
      </Box>
      
      <Divider />
      
      {/* Menu Items */}
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
              sx={{
                bgcolor: item.primary ? 'secondary.main' : 'inherit',
                color: item.primary ? 'white' : 'inherit',
                '&:hover': {
                  bgcolor: item.primary ? 'secondary.dark' : 'action.hover',
                },
                '&.Mui-selected': {
                  bgcolor: item.primary ? 'secondary.main' : item.ai ? '#ff9800' : 'action.selected',
                  color: item.primary || item.ai ? 'white' : 'inherit',
                }
              }}
            >
              <ListItemIcon sx={{ color: (item.primary || (item.ai && location.pathname === item.path)) ? 'white' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
      <Divider />
      
      {/* Logout */}
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex' }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Lawyer Portal
          </Typography>
          <IconButton color="inherit">
            <Badge badgeContent={5} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}
