import React, { useState } from 'react'
import { useQuery, useQueryClient } from 'react-query'
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Avatar,
  TextField,
  Button,
  Chip,
  Alert,
  Snackbar,
  Divider,
} from '@mui/material'
import { AccountCircle, Diamond, AccountBalance, CreditCard, Save } from '@mui/icons-material'
import { userService } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, setUser } = useAuth()
  const userId = user?.id || 1
  const queryClient = useQueryClient()

  const { data: profileData } = useQuery(['userProfile', userId], () => userService.getUser(userId), {
    initialData: user,
  })

  const [firstName, setFirstName] = useState(profileData?.firstName || user?.name?.split(' ')[0] || 'John')
  const [lastName, setLastName] = useState(profileData?.lastName || user?.name?.split(' ')[1] || 'Doe')
  const [email, setEmail] = useState(profileData?.email || user?.email || 'john.doe@example.com')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })

  const handleUpdate = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await userService.updateUser(userId, {
        firstName,
        lastName,
        name: `${firstName} ${lastName}`.trim(),
        email,
      })
      if (res.success) {
        setToast({ open: true, message: 'Profile updated successfully!', severity: 'success' })
        if (res.user) {
          setUser((prev) => ({ ...prev, ...res.user }))
        }
        queryClient.invalidateQueries('userProfile')
      }
    } catch (err) {
      setToast({ open: true, message: 'Failed to update profile.', severity: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const bankAccounts = profileData?.bankAccounts || [
    { bank: 'Discovery Bank', type: 'Platinum Suite', number: '•••• 4821', balance: 142850.50 },
    { bank: 'FNB Premier', type: 'Cheque', number: '•••• 9102', balance: 28400.00 },
  ]

  const initials = `${firstName[0] || ''}${lastName[0] || ''}`.toUpperCase() || 'JD'

  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
          User Profile & Settings
        </Typography>
        <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
          Manage your account credentials, Discovery Vitality membership, and linked financial institutions.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* User Card */}
        <Grid item xs={12} md={4}>
          <Paper className="glass-card" sx={{ p: 3, textAlign: 'center', height: '100%' }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                mx: 'auto',
                mb: 2,
                background: 'linear-gradient(135deg, #00F2FE 0%, #7C3AED 100%)',
                color: '#0B0F19',
                fontSize: '2rem',
                fontWeight: 900,
                boxShadow: '0 0 25px rgba(0, 242, 254, 0.4)',
              }}
            >
              {initials}
            </Avatar>

            <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
              {firstName} {lastName}
            </Typography>
            <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 2 }}>
              {email}
            </Typography>

            <Box display="flex" justifyContent="center" gap={1} mb={3}>
              <Chip
                icon={<Diamond sx={{ fontSize: '0.9rem !important', color: '#00F2FE !important' }} />}
                label={profileData?.tier || 'Diamond Vitality'}
                sx={{ bgcolor: 'rgba(0, 242, 254, 0.15)', color: '#00F2FE', fontWeight: 800 }}
              />
            </Box>

            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.08)', mb: 2 }} />

            <Box textAlign="left">
              <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>
                Vitality Membership Number
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 2 }}>
                {profileData?.membershipNumber || 'SW-98234-ZA'}
              </Typography>

              <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>
                Member Since
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                {profileData?.joined || '2024-01-15'}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Edit Form & Linked Accounts */}
        <Grid item xs={12} md={8}>
          <Paper className="glass-card" sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 3 }}>
              Personal Information
            </Typography>

            <Box component="form" onSubmit={handleUpdate}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="First Name"
                    fullWidth
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="Last Name"
                    fullWidth
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Email Address"
                    fullWidth
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Grid>
              </Grid>

              <Box mt={3} display="flex" justifyContent="flex-end">
                <Button
                  type="submit"
                  variant="contained"
                  disabled={saving}
                  startIcon={<Save />}
                  sx={{
                    bgcolor: '#00F2FE',
                    color: '#0B0F19',
                    fontWeight: 800,
                    '&:hover': { bgcolor: '#00E1EC' },
                  }}
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </Box>
            </Box>
          </Paper>

          {/* Linked Bank Accounts */}
          <Paper className="glass-card" sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" gap={1} mb={3}>
              <AccountBalance sx={{ color: '#00F2FE' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                Linked Financial Accounts
              </Typography>
            </Box>

            <Grid container spacing={2}>
              {bankAccounts.map((acc, idx) => (
                <Grid item xs={12} sm={6} key={idx}>
                  <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                        {acc.bank}
                      </Typography>
                      <Chip label={acc.type} size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#9CA3AF' }} />
                    </Box>
                    <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 1 }}>
                      Account: {acc.number}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: '#00F2FE' }}>
                      R{acc.balance ? acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast({ ...toast, open: false })}
      >
        <Alert severity={toast.severity} sx={{ width: '100%' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}
