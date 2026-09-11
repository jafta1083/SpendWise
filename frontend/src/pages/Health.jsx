import React from 'react'
import { useQuery } from 'react-query'
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
} from '@mui/material'
import {
  FitnessCenter,
  DirectionsRun,
  LocalFireDepartment,
  Timer,
  CheckCircle,
  Favorite,
} from '@mui/icons-material'
import { healthService } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Health() {
  const { user } = useAuth()
  const userId = user?.id || 1
  const { data: healthData } = useQuery(['healthScore', userId], () => healthService.getFinancialHealthScore(userId))

  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
          Health & Financial Wellness
        </Typography>
        <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
          Integrated Vitality fitness tracking and financial discipline metrics.
        </Typography>
      </Box>

      {/* Main Score Banner */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card className="glass-card" sx={{ height: '100%' }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Overall Wellness Score</Typography>
                <Favorite sx={{ color: '#EC4899' }} />
              </Box>
              <Typography variant="h2" sx={{ fontWeight: 900, color: '#10B981', mb: 1 }}>
                {healthData?.overallScore || 88}<span style={{ fontSize: '1.5rem', color: '#9CA3AF' }}>/100</span>
              </Typography>
              <Chip
                label={`Status: ${healthData?.status || 'Excellent'}`}
                sx={{ bgcolor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 700 }}
              />
            </CardContent>
          </Card>
        </Grid>

        {/* Vitality Fitness Overview */}
        <Grid item xs={12} md={8}>
          <Paper className="glass-card" sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 2 }}>
              Today's Vitality Fitness Tracking
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={6} sm={3}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <DirectionsRun sx={{ color: '#00F2FE', mb: 1 }} />
                  <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>Daily Steps</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                    {healthData?.vitalityFitness?.stepsToday?.toLocaleString() || '9,420'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <LocalFireDepartment sx={{ color: '#F59E0B', mb: 1 }} />
                  <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>Calories Burned</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                    {healthData?.vitalityFitness?.caloriesBurned || 580} kcal
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Timer sx={{ color: '#7C3AED', mb: 1 }} />
                  <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>Active Minutes</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                    {healthData?.vitalityFitness?.workoutMinutes || 45} mins
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6} sm={3}>
                <Box sx={{ p: 2, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <FitnessCenter sx={{ color: '#10B981', mb: 1 }} />
                  <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block' }}>Active Streak</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                    {healthData?.vitalityFitness?.activeStreakDays || 14} days
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Financial Health Pillars */}
      <Paper className="glass-card" sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 3 }}>
          Financial Health Disciplines
        </Typography>

        <Grid container spacing={3}>
          {(healthData?.metrics || []).map((m, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <Box sx={{ p: 2.5, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                    {m.name}
                  </Typography>
                  <Chip label={m.label} size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#F9FAFB', fontWeight: 700 }} />
                </Box>
                <Box display="flex" justifyContent="space-between" mb={0.5}>
                  <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Health Score</Typography>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: m.color || '#00F2FE' }}>{m.score}/100</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={m.score}
                  sx={{ height: 8, borderRadius: 4, bgcolor: 'rgba(255, 255, 255, 0.1)', '& .MuiLinearProgress-bar': { bgcolor: m.color || '#00F2FE' } }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  )
}
