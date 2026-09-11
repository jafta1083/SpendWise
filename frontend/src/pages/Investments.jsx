import React from 'react'
import { useQuery } from 'react-query'
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from '@mui/material'
import { TrendingUp, AccountBalance, PieChart as PieIcon, Shield } from '@mui/icons-material'
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts'
import { investmentService } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Investments() {
  const { user } = useAuth()
  const userId = user?.id || 1
  const { data: portfolioData } = useQuery(['portfolio', userId], () => investmentService.getPortfolio(userId))

  const allocations = portfolioData?.allocations || [
    { asset: 'Global Equity Index (S&P 500)', value: 112000.0, percentage: 45.0, color: '#00F2FE' },
    { asset: 'JSE Top 40 ETF', value: 74685.0, percentage: 30.0, color: '#7C3AED' },
    { asset: 'Government RSA Retail Bonds', value: 37342.5, percentage: 15.0, color: '#10B981' },
    { asset: 'Digital Assets (BTC/ETH)', value: 24922.5, percentage: 10.0, color: '#F59E0B' },
  ]

  return (
    <Box>
      <Box mb={4}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
          Investment Portfolio & Wealth
        </Typography>
        <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
          Discovery Invest portfolio tracking, diversified asset allocations, and yield growth.
        </Typography>
      </Box>

      {/* Top Metric Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Total Portfolio Value</Typography>
                <AccountBalance sx={{ color: '#00F2FE' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                R{portfolioData?.totalBalance ? portfolioData.totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '248,950.00'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Discovery Invest Suite</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Total Returns</Typography>
                <TrendingUp sx={{ color: '#10B981' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#10B981' }}>
                +R{portfolioData?.totalReturn ? portfolioData.totalReturn.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '32,450.00'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 700 }}>
                {portfolioData?.percentageReturn || '+15.01%'} annual yield
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Risk Profile</Typography>
                <Shield sx={{ color: '#7C3AED' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#7C3AED' }}>
                {portfolioData?.riskProfile || 'Balanced Growth'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Medium-High long term horizon</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Asset Allocation Chart & Details */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={5}>
          <Paper className="glass-card" sx={{ p: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <PieIcon sx={{ color: '#00F2FE' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                Asset Allocation
              </Typography>
            </Box>

            <Box sx={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={allocations} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                    {allocations.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || '#00F2FE'} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}
                    formatter={(val) => `R${val.toLocaleString()}`}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Box mt={2}>
              {allocations.map((item, idx) => (
                <Box key={idx} display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: item.color }} />
                    <Typography variant="body2" sx={{ color: '#9CA3AF', fontSize: '0.82rem' }}>{item.asset}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#F9FAFB' }}>{item.percentage}%</Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper className="glass-card" sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 3 }}>
              Holdings Breakdown
            </Typography>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Asset Class</TableCell>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Weight</TableCell>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Market Value</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {allocations.map((item, idx) => (
                    <TableRow key={idx}>
                      <TableCell sx={{ color: '#F9FAFB', fontWeight: 600 }}>{item.asset}</TableCell>
                      <TableCell><Chip label={`${item.percentage}%`} size="small" sx={{ bgcolor: 'rgba(255, 255, 255, 0.08)', color: '#F9FAFB', fontWeight: 700 }} /></TableCell>
                      <TableCell sx={{ color: '#00F2FE', fontWeight: 700 }}>R{item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}
