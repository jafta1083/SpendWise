import React, { createContext, useContext, useState, useEffect } from 'react'
import { userService } from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('spendwise_token') || null)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('spendwise_user_profile')
    if (savedUser) {
      try { return JSON.parse(savedUser) } catch (e) {}
    }
    const email = localStorage.getItem('spendwise_user')
    return email ? { id: 1, email, name: email.split('@')[0], firstName: 'John', lastName: 'Doe', tier: 'Diamond Vitality' } : null
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      userService.getCurrentUser()
        .then((userData) => {
          if (userData) {
            setUser(userData)
            localStorage.setItem('spendwise_user_profile', JSON.stringify(userData))
          }
        })
        .catch((err) => {
          console.warn('Could not refresh user profile:', err.message)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [token])

  const login = async (email, password) => {
    const res = await userService.login({ email, password })
    if (res && res.token) {
      localStorage.setItem('spendwise_token', res.token)
      setToken(res.token)
      if (res.user) {
        setUser(res.user)
        localStorage.setItem('spendwise_user', res.user.email)
        localStorage.setItem('spendwise_user_profile', JSON.stringify(res.user))
      }
      return res
    }
    throw new Error(res?.message || 'Login failed')
  }

  const register = async (userData) => {
    const res = await userService.register(userData)
    if (res && res.token) {
      localStorage.setItem('spendwise_token', res.token)
      setToken(res.token)
      if (res.user) {
        setUser(res.user)
        localStorage.setItem('spendwise_user', res.user.email)
        localStorage.setItem('spendwise_user_profile', JSON.stringify(res.user))
      }
      return res
    }
    throw new Error(res?.message || 'Registration failed')
  }

  const logout = () => {
    localStorage.removeItem('spendwise_token')
    localStorage.removeItem('spendwise_user')
    localStorage.removeItem('spendwise_user_profile')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        loading,
        login,
        register,
        logout,
        setUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
