import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Box } from '@mui/material'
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

function App() {
  const token = localStorage.getItem('spendwise_token')
  const isAuthenticated = Boolean(token)

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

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
    </Box>
  )
}

export default App
