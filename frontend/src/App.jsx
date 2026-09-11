import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Box, CircularProgress } from '@mui/material'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import Spending from './pages/Spending'
import Rewards from './pages/Rewards'
import Analytics from './pages/Analytics'
import Health from './pages/Health'
import Investments from './pages/Investments'
import Profile from './pages/Profile'
import Login from './pages/Login'
import Register from './pages/Register'
import { AuthProvider, useAuth } from './context/AuthContext'

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" width="100vw" bgcolor="#0B0F19">
        <CircularProgress sx={{ color: '#00F2FE' }} />
      </Box>
    )
  }

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} />

      {isAuthenticated ? (
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="spending" element={<Spending />} />
          <Route path="rewards" element={<Rewards />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="health" element={<Health />} />
          <Route path="investments" element={<Investments />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      ) : (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  )
}

function App() {
  return (
    <AuthProvider>
      <Box sx={{ display: 'flex', minHeight: '100vh', width: '100%', bgcolor: '#0B0F19' }}>
        <AppRoutes />
      </Box>
    </AuthProvider>
  )
}

export default App
