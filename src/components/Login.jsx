import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../App'

const Login = () => {
  const { login } = useApp()
  const [form, setForm] = useState({ login: '', password: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await login(form)
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold mb-2">Welcome Back</h1>
          <p className="text-gray-600">Sign in to access mental health support</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="input-field"
            placeholder="Username or Email"
            value={form.login}
            onChange={(e) => setForm({...form, login: e.target.value})}
            required
          />
          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({...form, password: e.target.value})}
            required
          />
          <button className="btn btn-primary w-full" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Sign up</Link>
        </p>

        <div className="mt-6 p-3 bg-red-50 border border-red-200 rounded text-sm">
          <strong>Need help now?</strong><br/>
          🚨 <a href="tel:988" className="text-red-600 font-semibold">988</a> - Crisis Lifeline<br/>
          🚑 <a href="tel:911" className="text-red-600 font-semibold">911</a> - Emergency
        </div>
      </div>
    </div>
  )
}

export default Login