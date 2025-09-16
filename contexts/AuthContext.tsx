 'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { apiClient, User } from '@/lib/api'

interface AuthContextType {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: { name?: string; preferences?: any }) => Promise<void>
  forgotPassword: (email: string) => Promise<void>
  resetPassword: (token: string, password: string) => Promise<void>
  clearError: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (apiClient.isAuthenticated()) {
          const currentUser = await apiClient.getCurrentUser()
          setUser(currentUser)
        }
      } catch (err) {
        console.error('Auth check failed:', err)
        // Clear invalid token
        apiClient.clearToken()
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.login({ email, password })
      setUser(response.data.user)
      
      // Trigger chat reload after successful login
      // This will be handled by the ChatContext when it detects authentication
    } catch (err: any) {
      setError(err.message || 'Login failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.register({ name, email, password })
      setUser(response.data.user)
    } catch (err: any) {
      setError(err.message || 'Registration failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      setLoading(true)
      await apiClient.logout()
      setUser(null)
    } catch (err: any) {
      console.error('Logout error:', err)
      // Clear user even if logout fails
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (data: { name?: string; preferences?: any }) => {
    try {
      setLoading(true)
      setError(null)
      const updatedUser = await apiClient.updateProfile(data)
      setUser(updatedUser)
    } catch (err: any) {
      setError(err.message || 'Profile update failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const forgotPassword = async (email: string) => {
    try {
      setLoading(true)
      setError(null)
      await apiClient.forgotPassword(email)
    } catch (err: any) {
      setError(err.message || 'Password reset request failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const resetPassword = async (token: string, password: string) => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.resetPassword(token, password)
      setUser(response.data.user)
    } catch (err: any) {
      setError(err.message || 'Password reset failed')
      throw err
    } finally {
      setLoading(false)
    }
  }

  const clearError = () => {
    setError(null)
  }

  const value: AuthContextType = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    forgotPassword,
    resetPassword,
    clearError,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
