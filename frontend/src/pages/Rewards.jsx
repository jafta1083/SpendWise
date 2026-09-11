import React, { useState } from 'react'
import { useQuery, useQueryClient } from 'react-query'
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  LinearProgress,
  Alert,
  Snackbar,
} from '@mui/material'
import {
  EmojiEvents,
  Diamond,
  TrendingUp,
  CardGiftcard,
  CheckCircle,
  LocalOffer,
} from '@mui/icons-material'
import { rewardsService } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Rewards() {
  const { user } = useAuth()
  const userId = user?.id || 1
  const queryClient = useQueryClient()
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' })

  const { data: rewardsData } = useQuery(['availableRewards', userId], () => rewardsService.getAvailableRewards(userId))
  const { data: challenges } = useQuery(['challenges'], () => rewardsService.getActiveChallenges())

  const handleRedeem = async (voucher) => {
    try {
      const res = await rewardsService.redeemVoucher(userId, voucher.id)
      if (res.success) {
        setToast({ open: true, message: `Redeemed ${voucher.title}! Code: ${res.voucherCode}`, severity: 'success' })
        queryClient.invalidateQueries('availableRewards')
      } else {
        setToast({ open: true, message: res.message || 'Redemption failed', severity: 'error' })
      }
    } catch (err) {
      setToast({ open: true, message: 'Error redeeming voucher', severity: 'error' })
    }
  }

  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
          Discovery Vitality Rewards
        </Typography>
        <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
          Earn points on partner spend, complete weekly wellness challenges, and redeem exclusive vouchers.
        </Typography>
      </Box>

      {/* Top Points Banner */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Vitality Points Balance</Typography>
                <EmojiEvents sx={{ color: '#F59E0B' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#FCD34D' }}>
                {rewardsData?.vitalityPoints ? rewardsData.vitalityPoints.toLocaleString() : '18,450'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                {rewardsData?.nextTierPoints ? `${rewardsData.nextTierPoints - rewardsData.vitalityPoints} pts to next tier` : 'Top tier achieved'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Membership Tier</Typography>
                <Diamond sx={{ color: '#00F2FE' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#00F2FE' }}>
                {rewardsData?.tier || 'Diamond'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Highest Vitality tier benefits</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Cashback Earned (YTD)</Typography>
                <TrendingUp sx={{ color: '#10B981' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#10B981' }}>
                R{rewardsData?.cashbackEarned ? rewardsData.cashbackEarned.toLocaleString() : '3,240.00'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Accumulated partner savings</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Available Vouchers */}
      <Paper className="glass-card" sx={{ p: 3, mb: 4 }}>
        <Box display="flex" alignItems="center" gap={1} mb={3}>
          <LocalOffer sx={{ color: '#00F2FE' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
            Available Partner Vouchers
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {(rewardsData?.vouchersAvailable || []).map((voucher) => (
            <Grid item xs={12} sm={6} md={3} key={voucher.id}>
              <Card
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 3,
                  p: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                }}
              >
                <CardContent>
                  <Chip label={voucher.partner} size="small" sx={{ bgcolor: 'rgba(0, 242, 254, 0.15)', color: '#00F2FE', fontWeight: 700, mb: 1.5 }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: '#F9FAFB', mb: 1 }}>
                    {voucher.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#FCD34D', fontWeight: 700, mb: 2 }}>
                    {voucher.costPoints} points
                  </Typography>
                </CardContent>
                <Box p={2} pt={0}>
                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => handleRedeem(voucher)}
                    disabled={(rewardsData?.vitalityPoints || 0) < voucher.costPoints}
                    sx={{
                      bgcolor: '#00F2FE',
                      color: '#0B0F19',
                      fontWeight: 800,
                      '&:hover': { bgcolor: '#00E1EC' },
                    }}
                  >
                    Redeem Voucher
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Active Challenges */}
      <Paper className="glass-card" sx={{ p: 3 }}>
        <Box display="flex" alignItems="center" gap={1} mb={3}>
          <CardGiftcard sx={{ color: '#7C3AED' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
            Active Vitality Challenges
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {(challenges || []).map((c) => (
            <Grid item xs={12} md={6} key={c.id}>
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  bgcolor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                    {c.title}
                  </Typography>
                  <Chip
                    icon={c.completed ? <CheckCircle sx={{ fontSize: '0.85rem !important' }} /> : undefined}
                    label={c.completed ? 'Completed' : `+${c.rewardPoints} pts`}
                    size="small"
                    sx={{
                      bgcolor: c.completed ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                      color: c.completed ? '#10B981' : '#FCD34D',
                      fontWeight: 700,
                    }}
                  />
                </Box>
                <Typography variant="body2" sx={{ color: '#9CA3AF', mb: 2 }}>
                  {c.description}
                </Typography>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Progress: {c.progress}%</Typography>
                  <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Expires in {c.expiresDays} days</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={c.progress}
                  sx={{ height: 6, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.1)', '& .MuiLinearProgress-bar': { bgcolor: c.completed ? '#10B981' : '#00F2FE' } }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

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
