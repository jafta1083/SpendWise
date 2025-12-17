import React from 'react'
import { useQuery } from 'react-query'
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
  Chip,
} from '@mui/material'
import {
  TrendingUp,
  EmojiEvents,
  FitnessCenter,
  AccountBalance,
} from '@mui/icons-material'
import { analyticsService, healthService, spendingService, rewardsService } from '../services/api'

export default function Dashboard() {
  const userId = 1 // In production, get from auth context

  const { data: spendingData } = useQuery('totalSpending', () =>
    spendingService.getTotalSpending(userId)
  )

  const { data: vitalityData } = useQuery('vitalityPoints', () =>
    healthService.getVitalityPoints(userId)
  )

  const { data: savingsData } = useQuery('savingsOpportunities', () =>
    analyticsService.getSavingsOpportunities(userId)
  )

  const StatCard = ({ title, value, subtitle, icon, color }) => (
    <Card elevation={2}>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="div" fontWeight="600">
              {value}
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
              {subtitle}
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: `${color}.light`,
              borderRadius: 2,
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )

  return (
    <Container maxWidth="xl">
      <Box mb={4}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          Welcome back! 👋
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Here's your financial wellness overview
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Spending"
            value={`R${spendingData?.data?.toLocaleString() || '0'}`}
            subtitle="This month"
            icon={<AccountBalance sx={{ fontSize: 40, color: 'primary.main' }} />}
            color="primary"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Vitality Points"
            value={vitalityData?.data?.current_points?.toLocaleString() || '0'}
            subtitle={vitalityData?.data?.vitality_status || 'Loading...'}
            icon={<EmojiEvents sx={{ fontSize: 40, color: 'secondary.main' }} />}
            color="secondary"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Savings Potential"
            value={`R${savingsData?.data?.summary?.total_potential_savings?.toLocaleString() || '0'}`}
            subtitle={`${savingsData?.data?.summary?.opportunities_count || 0} opportunities`}
            icon={<TrendingUp sx={{ fontSize: 40, color: 'success.main' }} />}
            color="success"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Health Score"
            value="85%"
            subtitle="Excellent"
            icon={<FitnessCenter sx={{ fontSize: 40, color: 'warning.main' }} />}
            color="warning"
          />
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Savings Opportunities
            </Typography>
            {savingsData?.data?.opportunities?.slice(0, 4).map((opp, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body1" fontWeight="500">
                    {opp.opportunity}
                  </Typography>
                  <Chip
                    label={opp.priority}
                    size="small"
                    color={opp.priority === 'High' ? 'error' : 'warning'}
                  />
                </Box>
                <Typography variant="body2" color="textSecondary" mb={1}>
                  {opp.description}
                </Typography>
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="success.main">
                    Save: R{opp.potential_savings}
                  </Typography>
                  {opp.potential_points > 0 && (
                    <Typography variant="body2" color="secondary.main">
                      Earn: {opp.potential_points} points
                    </Typography>
                  )}
                </Box>
              </Box>
            ))}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>
              Vitality Progress
            </Typography>
            <Box mb={3}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">Monthly Goal</Typography>
                <Typography variant="body2" fontWeight="600">
                  {vitalityData?.data?.monthly_progress?.percentage || 0}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={vitalityData?.data?.monthly_progress?.percentage || 0}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
            <Typography variant="body2" color="textSecondary" mb={2}>
              {vitalityData?.data?.points_to_next_status || 0} points to{' '}
              {vitalityData?.data?.next_status || 'next status'}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" fontWeight="600" gutterBottom>
              Points Breakdown
            </Typography>
            {Object.entries(vitalityData?.data?.breakdown || {}).map(([key, value]) => (
              <Box key={key} display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2" textTransform="capitalize">
                  {key.replace(/_/g, ' ')}
                </Typography>
                <Typography variant="body2" fontWeight="600">
                  {value}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  )
}
