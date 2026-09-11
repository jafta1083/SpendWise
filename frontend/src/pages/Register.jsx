import React, { useState } from 'react'
import { useNavigate, Link as RouterLink } from 'react-router-dom'
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  CircularProgress,
  Link
} from '@mui/material'
import { PersonAddOutlined } from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email || !password || !name) {
      setError('Please fill in all required fields.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setError('')
      setLoading(true)
      await register({ name, email, password })
      navigate('/')
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Registration failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="xs" sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Paper
        elevation={6}
        className="glass-card"
        sx={{
          p: 4,
          width: '100%',
          borderRadius: 4,
          background: 'rgba(17, 24, 39, 0.85)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #00F2FE 0%, #7C3AED 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mb: 1.5,
              boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
            }}
          >
            <PersonAddOutlined sx={{ color: '#0B0F19' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
            Create Account
          </Typography>
          <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
            Join SpendWise Financial Wellness
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Full Name"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Email Address"
            fullWidth
            margin="normal"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Password"
            fullWidth
            margin="normal"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            sx={{ mb: 2 }}
          />
          <TextField
            label="Confirm Password"
            fullWidth
            margin="normal"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
            sx={{ mb: 3 }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
            sx={{
              py: 1.4,
              background: 'linear-gradient(135deg, #00F2FE 0%, #00A3E0 100%)',
              color: '#0B0F19',
              fontWeight: 800,
              fontSize: '1rem',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #00E1EC 0%, #0090C5 100%)',
              },
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: '#0B0F19' }} /> : 'Create Account'}
          </Button>

          <Box mt={3} textAlign="center">
            <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
              Already have an account?{' '}
              <Link component={RouterLink} to="/login" sx={{ color: '#00F2FE', fontWeight: 700 }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}
