import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Header = ({ user, onLogout }) => {
  const location = useLocation()

  return (
    <header className="bg-white shadow border-b">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm">🧠</span>
          </div>
          <span className="font-bold text-xl">Mental Health Bot</span>
        </Link>

        <div className="flex items-center space-x-4">
          {location.pathname !== '/login' && location.pathname !== '/register' && (
            <button onClick={() => window.emergencyHelp()} className="btn btn-danger text-sm">
              🚨 Help
            </button>
          )}

          {user ? (
            <>
              <nav className="flex space-x-4">
                <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
                <Link to="/chat" className="text-gray-600 hover:text-gray-900">Chat</Link>
                <Link to="/activities" className="text-gray-600 hover:text-gray-900">Activities</Link>
                <Link to="/emergency" className="text-gray-600 hover:text-gray-900">Emergency</Link>
              </nav>
              <button onClick={onLogout} className="text-gray-600 hover:text-gray-900 text-sm">
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  )
}

export default Header