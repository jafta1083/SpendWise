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
  Link,
  Chip
} from '@mui/material'
import { LockOutlined } from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('john.doe@example.com')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email || !password) {
      setError('Please enter both email and password.')
      return
    }

    try {
      setError('')
      setLoading(true)
      await login(email, password)
      navigate('/')
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Invalid email or password'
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
            <LockOutlined sx={{ color: '#0B0F19' }} />
          </Box>
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
            Welcome to SpendWise
          </Typography>
          <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
            Discovery Vitality Financial Wellness
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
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
            {loading ? <CircularProgress size={24} sx={{ color: '#0B0F19' }} /> : 'Sign In'}
          </Button>

          <Box mt={3} textAlign="center">
            <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
              Don't have an account?{' '}
              <Link component={RouterLink} to="/register" sx={{ color: '#00F2FE', fontWeight: 700 }}>
                Register here
              </Link>
            </Typography>
          </Box>

          <Box mt={3} p={1.5} sx={{ backgroundColor: 'rgba(255, 255, 255, 0.04)', borderRadius: 2, textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mb: 0.5 }}>
              Default Demo Account:
            </Typography>
            <Chip
              label="john.doe@example.com / password123"
              size="small"
              onClick={() => {
                setEmail('john.doe@example.com')
                setPassword('password123')
              }}
              sx={{ color: '#00F2FE', cursor: 'pointer', fontSize: '0.75rem' }}
            />
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}
