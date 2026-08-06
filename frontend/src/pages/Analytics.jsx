import React, { useState } from 'react'
import { useQuery } from 'react-query'
import {
  Box,
  Grid,
  Paper,
  Typography,
  Chip,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import {
  Analytics as AnalyticsIcon,
  TrendingUp,
  AccountBalanceWallet,
  Savings,
  CalendarToday,
  Lightbulb,
} from '@mui/icons-material'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts'
import { analyticsService, spendingService } from '../services/api'

export default function Analytics() {
  const userId = 1
  const [timeRange, setTimeRange] = useState('6M')

  const { data: patterns } = useQuery('spendingPatterns', () => analyticsService.getSpendingPatterns(userId))
  const { data: opportunities } = useQuery('savingsOpportunities', () => analyticsService.getSavingsOpportunities(userId))
  const { data: categoryData } = useQuery('spendingByCategory', () => spendingService.getSpendingByCategory(userId))

  return (
    <Box>
      {/* Page Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              backgroundColor: 'rgba(0, 242, 254, 0.15)',
              color: '#00F2FE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(0, 242, 254, 0.3)',
            }}
          >
            <AnalyticsIcon />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
              Financial Analytics & Cash Flow
            </Typography>
            <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
              AI-driven insights into your monthly spending, income, and cash flow trends.
            </Typography>
          </Box>
        </Box>

        <Box display="flex" gap={1}>
          {['1M', '3M', '6M', '1Y'].map((range) => (
            <Button
              key={range}
              size="small"
              onClick={() => setTimeRange(range)}
              sx={{
                minWidth: 40,
                fontWeight: 700,
                backgroundColor: timeRange === range ? '#00F2FE' : 'rgba(255, 255, 255, 0.05)',
                color: timeRange === range ? '#0B0F19' : '#9CA3AF',
                '&:hover': { backgroundColor: timeRange === range ? '#00F2FE' : 'rgba(255, 255, 255, 0.1)' },
              }}
            >
              {range}
            </Button>
          ))}
        </Box>
      </Box>

      {/* Top 3 Metric Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>
                  Average Savings Rate
                </Typography>
                <Savings sx={{ color: '#10B981' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#10B981', mb: 0.5 }}>
                {patterns?.savingsRate || '45.4%'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                Net monthly income retained vs spent
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>
                  Average Daily Spend
                </Typography>
                <AccountBalanceWallet sx={{ color: '#00F2FE' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#00F2FE', mb: 0.5 }}>
                R{patterns?.avgDailySpending ? patterns.avgDailySpending.toFixed(2) : '818.33'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                Peak activity observed on <strong style={{ color: '#FCD34D' }}>{patterns?.peakSpendingDay || 'Saturday'}s</strong>
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>
                  Annual Savings Opportunities
                </Typography>
                <TrendingUp sx={{ color: '#FCD34D' }} />
              </Box>
              <Typography variant="h3" sx={{ fontWeight: 800, color: '#FCD34D', mb: 0.5 }}>
                R8,400.00
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                Potential savings identified across 3 categories
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Main Charts */}
      <Grid container spacing={3} mb={4}>
        {/* Income vs Expenses Bar Chart */}
        <Grid item xs={12} lg={8}>
          <Paper className="glass-card" sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 1 }}>
              Monthly Income vs Spending Comparison
            </Typography>
            <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mb: 3 }}>
              Historical cash flow tracking over the last 6 months
            </Typography>

            <Box sx={{ width: '100%', height: 320 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={patterns?.monthlyTrend || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="month" stroke="#9CA3AF" tickLine={false} />
                  <YAxis stroke="#9CA3AF" tickLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }} />
                  <Legend />
                  <Bar dataKey="income" fill="#00F2FE" name="Income (ZAR)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="spending" fill="#7C3AED" name="Spending (ZAR)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="savings" fill="#10B981" name="Savings (ZAR)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Savings Opportunities Table */}
        <Grid item xs={12} lg={4}>
          <Paper className="glass-card" sx={{ p: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Lightbulb sx={{ color: '#FCD34D' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                Savings Opportunities
              </Typography>
            </Box>

            {(opportunities || []).map((opp, idx) => (
              <Box
                key={idx}
                sx={{
                  p: 2,
                  mb: 2,
                  borderRadius: 3,
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                    {opp.title}
                  </Typography>
                  <Chip
                    label={`+R${opp.annualSavings}/yr`}
                    size="small"
                    sx={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 700, height: 22 }}
                  />
                </Box>
                <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mb: 1 }}>
                  {opp.recommendation}
                </Typography>
                <Chip
                  label={`Difficulty: ${opp.difficulty}`}
                  size="small"
                  sx={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#9CA3AF', fontSize: '0.65rem' }}
                />
              </Box>
            ))}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
