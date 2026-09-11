import React, { useState } from 'react'
import { useQuery, useQueryClient } from 'react-query'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Button,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  CircularProgress,
} from '@mui/material'
import {
  TrendingUp,
  EmojiEvents,
  FitnessCenter,
  AccountBalance,
  Add,
  ArrowUpward,
  ArrowDownward,
  Diamond,
  CheckCircle,
  Lightbulb,
} from '@mui/icons-material'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import {
  analyticsService,
  healthService,
  spendingService,
  rewardsService,
  recommendationService,
} from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const userId = user?.id || 1

  const [openModal, setOpenModal] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [newTx, setNewTx] = useState({ merchant: '', category: 'Groceries', amount: '' })

  const { data: totalSpending } = useQuery(['totalSpending', userId], () => spendingService.getTotalSpending(userId))
  const { data: rewardsData } = useQuery(['availableRewards', userId], () => rewardsService.getAvailableRewards(userId))
  const { data: healthData } = useQuery(['healthScore', userId], () => healthService.getFinancialHealthScore(userId))
  const { data: spendingPatterns } = useQuery(['spendingPatterns', userId], () => analyticsService.getSpendingPatterns(userId))
  const { data: categoriesData } = useQuery(['spendingByCategory', userId], () => spendingService.getSpendingByCategory(userId))
  const { data: recommendations } = useQuery(['recommendations', userId], () => recommendationService.getSpendingRecommendations(userId))
  const { data: transactions } = useQuery(['transactions', userId], () => spendingService.getTransactions(userId))

  const handleAddTx = async () => {
    if (!newTx.merchant || !newTx.amount) return
    try {
      setSubmitting(true)
      await spendingService.createTransaction({
        userId,
        merchant: newTx.merchant,
        category: newTx.category,
        amount: parseFloat(newTx.amount),
      })
      queryClient.invalidateQueries('transactions')
      queryClient.invalidateQueries('totalSpending')
      queryClient.invalidateQueries('spendingByCategory')
      queryClient.invalidateQueries('spendingPatterns')
      queryClient.invalidateQueries('availableRewards')
      setOpenModal(false)
      setNewTx({ merchant: '', category: 'Groceries', amount: '' })
    } catch (err) {
      console.error('Failed to create transaction:', err)
    } finally {
      setSubmitting(false)
    }
  }

  const StatCard = ({ title, value, subtitle, icon, color, change }) => (
    <Card
      className="glass-card glass-card-interactive"
      sx={{
        height: '100%',
        p: 0.5,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>
            {title}
          </Typography>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              backgroundColor: `rgba(${color}, 0.15)`,
              color: `rgb(${color})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid rgba(${color}, 0.3)`,
            }}
          >
            {icon}
          </Box>
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB', mb: 1, letterSpacing: '-0.02em' }}>
          {value}
        </Typography>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
            {subtitle}
          </Typography>
          {change !== undefined && (
            <Chip
              icon={change > 0 ? <ArrowUpward sx={{ fontSize: '0.8rem !important' }} /> : <ArrowDownward sx={{ fontSize: '0.8rem !important' }} />}
              label={`${Math.abs(change)}%`}
              size="small"
              sx={{
                height: 22,
                fontSize: '0.7rem',
                fontWeight: 700,
                backgroundColor: change > 0 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                color: change > 0 ? '#10B981' : '#EF4444',
                border: `1px solid ${change > 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`,
              }}
            />
          )}
        </Box>
      </CardContent>
    </Card>
  )

  const firstName = user?.firstName || user?.name?.split(' ')[0] || 'John'

  return (
    <Box>
      {/* Header Banner */}
      <Box display="flex" flexDirection={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} mb={4} gap={2}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
            Good afternoon, {firstName} 👋
          </Typography>
          <Typography variant="body1" sx={{ color: '#9CA3AF' }}>
            Here is your Discovery Vitality financial wellness & rewards overview for August.
          </Typography>
        </Box>

        <Box display="flex" gap={2}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setOpenModal(true)}
            sx={{
              background: 'linear-gradient(135deg, #00F2FE 0%, #00A3E0 100%)',
              color: '#0B0F19',
              fontWeight: 800,
              boxShadow: '0 0 20px rgba(0, 242, 254, 0.4)',
            }}
          >
            Add Transaction
          </Button>
        </Box>
      </Box>

      {/* Top 4 Stat Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Monthly Spending"
            value={`R${totalSpending?.total ? totalSpending.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '5,455.50'}`}
            subtitle={totalSpending?.month || 'August 2026'}
            icon={<AccountBalance />}
            color="0, 242, 254"
            change={totalSpending?.changeVsLastMonth || -8.4}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Vitality Rewards Points"
            value={`${rewardsData?.vitalityPoints ? rewardsData.vitalityPoints.toLocaleString() : '18,450'} pts`}
            subtitle={`${rewardsData?.tier || 'Diamond'} Status Tier`}
            icon={<EmojiEvents />}
            color="245, 158, 11"
            change={12.5}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Financial Health Score"
            value={`${healthData?.overallScore || 88}/100`}
            subtitle={`Status: ${healthData?.status || 'Excellent'}`}
            icon={<FitnessCenter />}
            color="16, 185, 129"
            change={3.2}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Cashback Earned"
            value={`R${rewardsData?.cashbackEarned ? rewardsData.cashbackEarned.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '3,240.00'}`}
            subtitle="Total YTD Savings"
            icon={<TrendingUp />}
            color="124, 58, 237"
            change={18.0}
          />
        </Grid>
      </Grid>

      {/* Main Charts & Recommendations Grid */}
      <Grid container spacing={3} mb={4}>
        {/* Cash Flow Area Chart */}
        <Grid item xs={12} lg={8}>
          <Paper className="glass-card" sx={{ p: 3, height: '100%' }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Box>
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                  Cash Flow Analysis & Savings Trend
                </Typography>
                <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                  Monthly income vs spending vs net savings
                </Typography>
              </Box>
              <Chip label="Real-time Sync" size="small" sx={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 700 }} />
            </Box>

            <Box sx={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={spendingPatterns?.monthlyTrend || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F2FE" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#00F2FE" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="spendingGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#9CA3AF" tickLine={false} />
                  <YAxis stroke="#9CA3AF" tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#F9FAFB' }}
                  />
                  <Area type="monotone" dataKey="income" stroke="#00F2FE" strokeWidth={3} fillOpacity={1} fill="url(#incomeGrad)" name="Income" />
                  <Area type="monotone" dataKey="spending" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#spendingGrad)" name="Spending" />
                </AreaChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>

        {/* Category Breakdown Pie Chart */}
        <Grid item xs={12} lg={4}>
          <Paper className="glass-card" sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 1 }}>
              Spending Breakdown
            </Typography>
            <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mb: 2 }}>
              Category distribution for August
            </Typography>

            <Box sx={{ width: '100%', height: 210, display: 'flex', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoriesData || []}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="amount"
                  >
                    {(categoriesData || []).map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || '#00F2FE'} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#111827', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#F9FAFB' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Box sx={{ mt: 1 }}>
              {(categoriesData || []).slice(0, 3).map((item, idx) => (
                <Box key={idx} display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: item.color }} />
                    <Typography variant="body2" sx={{ color: '#9CA3AF', fontSize: '0.82rem' }}>
                      {item.category}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: '#F9FAFB', fontSize: '0.85rem' }}>
                    R{item.amount.toLocaleString()} ({item.percentage}%)
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* AI Recommendations & Recent Transactions Grid */}
      <Grid container spacing={3}>
        {/* Smart AI Recommendations */}
        <Grid item xs={12} md={5}>
          <Paper className="glass-card" sx={{ p: 3, height: '100%' }}>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <Lightbulb sx={{ color: '#FCD34D' }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                AI Savings & Reward Insights
              </Typography>
            </Box>

            {(recommendations || []).map((item) => (
              <Box
                key={item.id}
                sx={{
                  p: 2,
                  mb: 2,
                  borderRadius: 3,
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  transition: 'all 0.2s',
                  '&:hover': { border: '1px solid rgba(0, 242, 254, 0.3)' },
                }}
              >
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#00F2FE' }}>
                    {item.title}
                  </Typography>
                  <Chip label={`Save R${item.potentialSavings}`} size="small" sx={{ backgroundColor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 700, height: 22 }} />
                </Box>
                <Typography variant="caption" sx={{ color: '#9CA3AF', display: 'block', mb: 1 }}>
                  {item.description}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>

        {/* Transactions Table */}
        <Grid item xs={12} md={7}>
          <Paper className="glass-card" sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
                Recent Transactions
              </Typography>
              <Button size="small" sx={{ color: '#00F2FE', fontWeight: 700 }} onClick={() => navigate('/spending')}>
                View All
              </Button>
            </Box>

            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700, borderColor: 'rgba(255, 255, 255, 0.08)' }}>Merchant</TableCell>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700, borderColor: 'rgba(255, 255, 255, 0.08)' }}>Category</TableCell>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700, borderColor: 'rgba(255, 255, 255, 0.08)' }}>Amount</TableCell>
                    <TableCell sx={{ color: '#9CA3AF', fontWeight: 700, borderColor: 'rgba(255, 255, 255, 0.08)' }}>Reward</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(transactions || []).slice(0, 5).map((tx) => (
                    <TableRow key={tx.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                      <TableCell sx={{ color: '#F9FAFB', fontWeight: 600, borderColor: 'rgba(255, 255, 255, 0.05)' }}>
                        {tx.merchant}
                      </TableCell>
                      <TableCell sx={{ color: '#9CA3AF', borderColor: 'rgba(255, 255, 255, 0.05)' }}>
                        {tx.category}
                      </TableCell>
                      <TableCell sx={{ color: '#F9FAFB', fontWeight: 700, borderColor: 'rgba(255, 255, 255, 0.05)' }}>
                        R{typeof tx.amount === 'number' ? tx.amount.toFixed(2) : tx.amount}
                      </TableCell>
                      <TableCell sx={{ color: '#FCD34D', fontWeight: 700, borderColor: 'rgba(255, 255, 255, 0.05)' }}>
                        +{tx.rewardsPoints} pts
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Add Transaction Dialog Modal */}
      <Dialog open={openModal} onClose={() => setOpenModal(false)} PaperProps={{ sx: { backgroundColor: '#111827', borderRadius: 4, p: 1, minWidth: 360 } }}>
        <DialogTitle sx={{ color: '#F9FAFB', fontWeight: 700 }}>Add New Transaction</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Merchant / Store Name"
            fullWidth
            variant="outlined"
            value={newTx.merchant}
            onChange={(e) => setNewTx({ ...newTx, merchant: e.target.value })}
            sx={{ mb: 2, mt: 1 }}
          />
          <TextField
            select
            margin="dense"
            label="Category"
            fullWidth
            variant="outlined"
            value={newTx.category}
            onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
            sx={{ mb: 2 }}
          >
            {['Groceries', 'Fuel & Transport', 'Dining Out', 'Utilities', 'Shopping', 'Health & Fitness'].map((cat) => (
              <MenuItem key={cat} value={cat}>{cat}</MenuItem>
            ))}
          </TextField>
          <TextField
            margin="dense"
            label="Amount (ZAR)"
            type="number"
            fullWidth
            variant="outlined"
            value={newTx.amount}
            onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenModal(false)} sx={{ color: '#9CA3AF' }} disabled={submitting}>Cancel</Button>
          <Button
            onClick={handleAddTx}
            variant="contained"
            disabled={submitting}
            sx={{ backgroundColor: '#00F2FE', color: '#0B0F19', fontWeight: 800 }}
          >
            {submitting ? <CircularProgress size={22} sx={{ color: '#0B0F19' }} /> : 'Save Transaction'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
