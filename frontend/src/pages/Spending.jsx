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
  Chip,
  LinearProgress,
  CircularProgress,
} from '@mui/material'
import { Add, AccountBalance, TrendingDown, Receipt } from '@mui/icons-material'
import { spendingService } from '../services/api'
import { useAuth } from '../context/AuthContext'

export default function Spending() {
  const { user } = useAuth()
  const userId = user?.id || 1
  const queryClient = useQueryClient()

  const [openModal, setOpenModal] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [submitting, setSubmitting] = useState(false)
  const [newTx, setNewTx] = useState({ merchant: '', category: 'Groceries', amount: '' })

  const { data: totalSpending } = useQuery(['totalSpending', userId], () => spendingService.getTotalSpending(userId))
  const { data: categoriesData } = useQuery(['spendingByCategory', userId], () => spendingService.getSpendingByCategory(userId))
  const { data: transactions, isLoading } = useQuery(['transactions', userId], () => spendingService.getTransactions(userId))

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
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const filteredTransactions = (transactions || []).filter((tx) =>
    selectedCategory === 'All' ? true : tx.category.toLowerCase().includes(selectedCategory.toLowerCase())
  )

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
            Transactions & Budgets
          </Typography>
          <Typography variant="body2" sx={{ color: '#9CA3AF' }}>
            Monitor your monthly expenses and category budget limits.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenModal(true)}
          sx={{
            background: 'linear-gradient(135deg, #00F2FE 0%, #00A3E0 100%)',
            color: '#0B0F19',
            fontWeight: 800,
          }}
        >
          Add Expense
        </Button>
      </Box>

      {/* Summary Stat Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Total Spent</Typography>
                <AccountBalance sx={{ color: '#00F2FE' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                R{totalSpending?.total ? totalSpending.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>
                {totalSpending?.month || 'August 2026'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Transactions Count</Typography>
                <Receipt sx={{ color: '#7C3AED' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#F9FAFB' }}>
                {transactions ? transactions.length : 0}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Recorded purchases</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card className="glass-card">
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>Vs Previous Month</Typography>
                <TrendingDown sx={{ color: '#10B981' }} />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#10B981' }}>
                {totalSpending?.changeVsLastMonth ? `${totalSpending.changeVsLastMonth}%` : '-8.4%'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9CA3AF' }}>Reduced expenditure</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Category Budgets & Filter */}
      <Paper className="glass-card" sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB', mb: 2 }}>
          Category Spending vs Budget Limits
        </Typography>
        <Grid container spacing={2}>
          {(categoriesData || []).map((cat, idx) => (
            <Grid item xs={12} sm={6} md={2.4} key={idx}>
              <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <Typography variant="body2" sx={{ color: '#9CA3AF', fontWeight: 600 }}>{cat.category}</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#F9FAFB' }}>R{cat.amount.toLocaleString()}</Typography>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(cat.percentage * 2, 100)}
                  sx={{ my: 1, height: 6, borderRadius: 3, bgcolor: 'rgba(255, 255, 255, 0.1)', '& .MuiLinearProgress-bar': { bgcolor: cat.color } }}
                />
                <Typography variant="caption" sx={{ color: '#9CA3AF' }}>{cat.percentage}% of total</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Transactions Table */}
      <Paper className="glass-card" sx={{ p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#F9FAFB' }}>
            All Transactions
          </Typography>
          <TextField
            select
            size="small"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            sx={{ minWidth: 160 }}
          >
            <MenuItem value="All">All Categories</MenuItem>
            <MenuItem value="Groceries">Groceries</MenuItem>
            <MenuItem value="Fuel">Fuel & Transport</MenuItem>
            <MenuItem value="Dining">Dining Out</MenuItem>
            <MenuItem value="Health">Health & Fitness</MenuItem>
            <MenuItem value="Shopping">Shopping</MenuItem>
            <MenuItem value="Utilities">Utilities</MenuItem>
          </TextField>
        </Box>

        {isLoading ? (
          <Box display="flex" justifyContent="center" p={4}><CircularProgress sx={{ color: '#00F2FE' }} /></Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Merchant</TableCell>
                  <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Category</TableCell>
                  <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Date</TableCell>
                  <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Status</TableCell>
                  <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Amount</TableCell>
                  <TableCell sx={{ color: '#9CA3AF', fontWeight: 700 }}>Points Earned</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredTransactions.map((tx) => (
                  <TableRow key={tx.id}>
                    <TableCell sx={{ color: '#F9FAFB', fontWeight: 600 }}>{tx.merchant}</TableCell>
                    <TableCell sx={{ color: '#9CA3AF' }}>{tx.category}</TableCell>
                    <TableCell sx={{ color: '#9CA3AF' }}>{tx.date}</TableCell>
                    <TableCell><Chip label={tx.status || 'Completed'} size="small" sx={{ bgcolor: 'rgba(16, 185, 129, 0.15)', color: '#10B981', fontWeight: 700 }} /></TableCell>
                    <TableCell sx={{ color: '#F9FAFB', fontWeight: 700 }}>R{typeof tx.amount === 'number' ? tx.amount.toFixed(2) : tx.amount}</TableCell>
                    <TableCell sx={{ color: '#FCD34D', fontWeight: 700 }}>+{tx.rewardsPoints} pts</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>

      {/* Add Transaction Dialog */}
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
