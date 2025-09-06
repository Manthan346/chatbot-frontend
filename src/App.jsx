import React, { useState, useEffect, createContext, useContext } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import api from './utils/api'

// Import components
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import Chat from './components/Chat'
import Emergency from './components/Emergency'
import SelfCare from './components/SelfCare'
import Header from './components/Header'

const AppContext = createContext()
export const useApp = () => useContext(AppContext)

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    const token = localStorage.getItem('token')

    if (!token) {
      setLoading(false)
      return
    }

    try {
      const response = await api.get('/auth/profile')

      if (response.data?.success && response.data?.user) {
        setUser(response.data.user)
      } else {
        localStorage.removeItem('token')
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error.response?.status)

      // Only remove token on auth errors, not network errors
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token')
        setUser(null)
      }
    } finally {
      setLoading(false)
    }
  }

  const login = async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials)

      if (response.data?.success && response.data?.token) {
        localStorage.setItem('token', response.data.token)
        setUser(response.data.user)
        navigate('/dashboard')
        return { success: true }
      } else {
        throw new Error(response.data?.message || 'Login failed')
      }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)

      if (response.data?.success && response.data?.token) {
        localStorage.setItem('token', response.data.token)
        setUser(response.data.user)
        navigate('/dashboard')
        return { success: true }
      } else {
        throw new Error(response.data?.message || 'Registration failed')
      }
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
    navigate('/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">Loading your mental health support...</p>
        </div>
      </div>
    )
  }

  return (
    <AppContext.Provider value={{ user, login, register, logout }}>
      <div className="min-h-screen bg-gray-50">
        <Header user={user} onLogout={logout} />

        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/chat" element={user ? <Chat /> : <Navigate to="/login" />} />
          <Route path="/activities" element={user ? <SelfCare /> : <Navigate to="/login" />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </AppContext.Provider>
  )
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  )
}