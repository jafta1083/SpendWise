import React, { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Chip,
  Badge,
  Tooltip,
} from '@mui/material'
import {
  Dashboard as DashboardIcon,
  AccountBalance as AccountBalanceIcon,
  EmojiEvents as RewardsIcon,
  Analytics as AnalyticsIcon,
  FitnessCenter as HealthIcon,
  TrendingUp as InvestmentsIcon,
  Menu as MenuIcon,
  AccountCircle,
  Logout,
  Notifications,
  Diamond,
} from '@mui/icons-material'
import { useAuth } from '../../context/AuthContext'

const drawerWidth = 260

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { text: 'Analytics & Insights', icon: <AnalyticsIcon />, path: '/analytics' },
  { text: 'Transactions & Budget', icon: <AccountBalanceIcon />, path: '/spending' },
  { text: 'Vitality Rewards', icon: <RewardsIcon />, path: '/rewards', badge: '18.4k' },
  { text: 'Health & Wellness', icon: <HealthIcon />, path: '/health', badge: '88%' },
  { text: 'Investment Portfolio', icon: <InvestmentsIcon />, path: '/investments' },
]

export default function Layout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [notificationsAnchor, setNotificationsAnchor] = useState(null)

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen)
  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const handleNotificationsOpen = (e) => setNotificationsAnchor(e.currentTarget)
  const handleNotificationsClose = () => setNotificationsAnchor(null)

  const handleNavigation = (path) => {
    navigate(path)
    setMobileOpen(false)
  }

  const handleLogout = () => {
    handleMenuClose()
    logout()
    navigate('/login')
  }

  const displayName = user?.name || user?.firstName || 'John Doe'
  const displayEmail = user?.email || 'john.doe@example.com'
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase() || 'JD'

  const activeItem = menuItems.find((item) => item.path === location.pathname)
  const pageTitle = activeItem?.text || 'Financial Wellness Hub'
  const pageSubtitle = {
    '/': 'Your complete financial picture, in one place',
    '/analytics': 'Trends and insights tailored to your money goals',
    '/spending': 'Stay on top of every purchase and budget',
    '/rewards': 'Make more of your Vitality membership',
    '/health': 'Build healthy habits for your money and wellbeing',
    '/investments': 'Track the long-term view of your wealth',
    '/profile': 'Manage your SpendWise account and preferences',
  }[location.pathname] || 'Real-time multi-service financial analytics & rewards platform'

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: '#0B0F19' }}>
      {/* Brand Header */}
      <Toolbar sx={{ px: 3, display: 'flex', alignItems: 'center', gap: 1.5, py: 1 }}>
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #00F2FE 0%, #7C3AED 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
          }}
        >
          <Typography variant="h6" sx={{ color: '#0B0F19', fontWeight: 900, fontSize: '1.3rem' }}>
            S
          </Typography>
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '-0.02em', color: '#F9FAFB' }}>
            SpendWise
          </Typography>
          <Typography variant="caption" sx={{ color: '#9CA3AF', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <span className="live-dot" /> Financial Platform
          </Typography>
        </Box>
      </Toolbar>

      <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }} />

      {/* User Tier Status Banner */}
      <Box sx={{ px: 2, py: 2 }}>
        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.1) 0%, rgba(124, 58, 237, 0.15) 100%)',
            border: '1px solid rgba(0, 242, 254, 0.25)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Chip
              icon={<Diamond sx={{ fontSize: '0.9rem !important', color: '#00F2FE !important' }} />}
              label={user?.tier ? user.tier.toUpperCase() : "DIAMOND TIER"}
              size="small"
              sx={{
                fontSize: '0.65rem',
                fontWeight: 800,
                backgroundColor: 'rgba(0, 242, 254, 0.15)',
                color: '#00F2FE',
                border: '1px solid rgba(0, 242, 254, 0.3)',
              }}
            />
            <Typography variant="caption" sx={{ color: '#FCD34D', fontWeight: 700 }}>
              18,450 pts
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#F9FAFB', fontSize: '0.85rem' }}>
            Discovery Vitality Suite
          </Typography>
        </Box>
      </Box>

      {/* Navigation List */}
      <List sx={{ px: 1.5, flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.8 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                sx={{
                  borderRadius: '12px',
                  py: 1.2,
                  px: 2,
                  backgroundColor: isActive ? 'rgba(0, 242, 254, 0.12)' : 'transparent',
                  border: isActive ? '1px solid rgba(0, 242, 254, 0.3)' : '1px solid transparent',
                  color: isActive ? '#00F2FE' : '#9CA3AF',
                  transition: 'all 0.2s ease-in-out',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    color: '#F9FAFB',
                    transform: 'translateX(3px)',
                  },
                }}
              >
                <ListItemIcon sx={{ color: isActive ? '#00F2FE' : '#9CA3AF', minWidth: 38 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  primaryTypographyProps={{
                    fontSize: '0.88rem',
                    fontWeight: isActive ? 700 : 500,
                  }}
                />
                {item.badge && (
                  <Chip
                    label={item.badge}
                    size="small"
                    sx={{
                      height: 20,
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      backgroundColor: isActive ? '#00F2FE' : 'rgba(255, 255, 255, 0.1)',
                      color: isActive ? '#0B0F19' : '#9CA3AF',
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>

      {/* Profile quick access */}
      <Box sx={{ p: 2, borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <ListItemButton
          onClick={() => handleNavigation('/profile')}
          sx={{
            borderRadius: 3,
            p: 1.5,
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <Avatar sx={{ width: 36, height: 36, background: 'linear-gradient(135deg, #00F2FE 0%, #7C3AED 100%)', color: '#0B0F19', fontWeight: 800, mr: 1.5 }}>
            {initials}
          </Avatar>
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="body2" sx={{ fontWeight: 700, color: '#F9FAFB', whiteSpace: 'nowrap' }}>
              {displayName}
            </Typography>
            <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>
              {displayEmail}
            </Typography>
          </Box>
        </ListItemButton>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', width: '100%', minHeight: '100vh', backgroundColor: '#0B0F19' }}>
      {/* Top Header Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: 'rgba(11, 15, 25, 0.85)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 } }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' }, color: '#00F2FE' }}
          >
            <MenuIcon />
          </IconButton>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', fontSize: { xs: '1rem', sm: '1.2rem' } }}>
              {pageTitle}
            </Typography>
            <Typography variant="caption" sx={{ color: '#9CA3AF', display: { xs: 'none', sm: 'block' } }}>
              {pageSubtitle}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Tooltip title="Notifications">
              <IconButton onClick={handleNotificationsOpen} sx={{ color: '#9CA3AF', '&:hover': { color: '#00F2FE' } }}>
                <Badge badgeContent={3} color="primary">
                  <Notifications />
                </Badge>
              </IconButton>
            </Tooltip>

            <IconButton onClick={handleMenuOpen} sx={{ p: 0.5 }}>
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #00F2FE 0%, #7C3AED 100%)',
                  color: '#0B0F19',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                }}
              >
                {initials}
              </Avatar>
            </IconButton>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  width: 200,
                  backgroundColor: '#111827',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 3,
                },
              }}
            >
              <MenuItem onClick={() => { handleMenuClose(); navigate('/profile'); }}>
                <ListItemIcon><AccountCircle fontSize="small" sx={{ color: '#00F2FE' }} /></ListItemIcon>
                <ListItemText primary="User Profile" />
              </MenuItem>
              <MenuItem onClick={handleLogout} sx={{ color: '#EF4444' }}>
                <ListItemIcon><Logout fontSize="small" sx={{ color: '#EF4444' }} /></ListItemIcon>
                <ListItemText primary="Logout" />
              </MenuItem>
            </Menu>

            <Menu
              anchorEl={notificationsAnchor}
              open={Boolean(notificationsAnchor)}
              onClose={handleNotificationsClose}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  width: 320,
                  p: 1,
                  backgroundColor: '#111827',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 3,
                },
              }}
            >
              <Typography variant="subtitle2" sx={{ p: 1, fontWeight: 700, color: '#00F2FE' }}>
                System Notifications
              </Typography>
              <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)' }} />
              <MenuItem onClick={handleNotificationsClose}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>🎉 500 Vitality Points Added</Typography>
                  <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Woolworths HealthyFood cashback processed</Typography>
                </Box>
              </MenuItem>
              <MenuItem onClick={handleNotificationsClose}>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>💡 R450 Savings Opportunity</Typography>
                  <Typography variant="caption" sx={{ color: '#9CA3AF' }}>AI recommendation generated for dining out</Typography>
                </Box>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Side Navigation Drawer */}
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid rgba(255, 255, 255, 0.08)' },
          }}
        >
          {drawerContent}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth, borderRight: '1px solid rgba(255, 255, 255, 0.08)' },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content Area */}
      <Box
        component="main"
        className="animate-fade-in"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}
