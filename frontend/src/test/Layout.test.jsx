import React from 'react'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Layout from '../components/Layout/Layout'
import { AuthProvider } from '../context/AuthContext'

describe('Layout Component', () => {
  it('renders navigation brand and menu items', () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <Layout />
        </AuthProvider>
      </BrowserRouter>
    )

    expect(screen.getAllByText(/SpendWise/i)[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Dashboard/i)[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Analytics & Insights/i)[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Transactions & Budget/i)[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Vitality Rewards/i)[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Health & Wellness/i)[0]).toBeInTheDocument()
    expect(screen.getAllByText(/Investment Portfolio/i)[0]).toBeInTheDocument()
  })
})
