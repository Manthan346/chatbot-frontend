import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../App'

const Register = () => {
  const { register: registerUser } = useApp()
  const [form, setForm] = useState({ 
    firstName: '', 
    lastName: '', 
    username: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!form.firstName.trim()) {
      newErrors.firstName = 'First name is required'
    }

    if (!form.username.trim()) {
      newErrors.username = 'Username is required'
    } else if (form.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters'
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)) {
      newErrors.email = 'Invalid email address'
    }

    if (!form.password) {
      newErrors.password = 'Password is required'
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)
    setErrors({})

    try {
      const userData = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        username: form.username.trim().toLowerCase(),
        email: form.email.trim().toLowerCase(),
        password: form.password
      }

      await registerUser(userData)
    } catch (err) {
      console.error('Registration error:', err)

      if (err.response?.data?.message) {
        setErrors({ submit: err.response.data.message })
      } else if (err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      } else {
        setErrors({ submit: 'Registration failed. Please try again.' })
      }
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Join Our Community</h1>
          <p className="text-gray-600">Create your mental health support account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {errors.submit && (
            <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-700">
              {errors.submit}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <input
                className={`input-field ${errors.firstName ? 'border-red-500' : ''}`}
                placeholder="First Name"
                value={form.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                disabled={loading}
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>

            <div>
              <input
                className="input-field"
                placeholder="Last Name (Optional)"
                value={form.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                disabled={loading}
              />
            </div>
          </div>

          <div>
            <input
              className={`input-field ${errors.username ? 'border-red-500' : ''}`}
              placeholder="Username"
              value={form.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              disabled={loading}
            />
            {errors.username && (
              <p className="text-red-500 text-xs mt-1">{errors.username}</p>
            )}
          </div>

          <div>
            <input
              className={`input-field ${errors.email ? 'border-red-500' : ''}`}
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              disabled={loading}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              className={`input-field ${errors.password ? 'border-red-500' : ''}`}
              type="password"
              placeholder="Password (min 6 characters)"
              value={form.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              disabled={loading}
            />
            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password}</p>
            )}
          </div>

          <div>
            <input
              className={`input-field ${errors.confirmPassword ? 'border-red-500' : ''}`}
              type="password"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              disabled={loading}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          <button 
            className="btn btn-primary w-full" 
            type="submit" 
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign in here
          </Link>
        </p>

        <div className="mt-6 p-3 bg-red-50 border border-red-200 rounded text-sm">
          <strong>Need help now?</strong><br/>
          🚨 <a href="tel:988" className="text-red-600 font-semibold">988</a> - Crisis Lifeline<br/>
          🚑 <a href="tel:911" className="text-red-600 font-semibold">911</a> - Emergency<br/>
          💬 Text HOME to 741741
        </div>
      </div>
    </div>
  )
}

export default Register