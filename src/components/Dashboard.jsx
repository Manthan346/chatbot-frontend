import React from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../App'

const Dashboard = () => {
  const { user } = useApp()

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome, {user?.firstName || user?.username}! 👋
        </h1>
        <p className="text-gray-600">Your mental health support dashboard</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <div className="card text-center">
          <div className="text-3xl mb-2">💬</div>
          <h3 className="font-semibold mb-2">Chat Support</h3>
          <p className="text-sm text-gray-600 mb-4">Talk to AI counselor</p>
          <Link to="/chat" className="btn btn-primary">Start Chat</Link>
        </div>

        <div className="card text-center">
          <div className="text-3xl mb-2">🧘</div>
          <h3 className="font-semibold mb-2">Self-Care</h3>
          <p className="text-sm text-gray-600 mb-4">Guided activities</p>
          <Link to="/activities" className="btn btn-primary">Browse Activities</Link>
        </div>

        <div className="card text-center">
          <div className="text-3xl mb-2">🆘</div>
          <h3 className="font-semibold mb-2">Emergency Help</h3>
          <p className="text-sm text-gray-600 mb-4">Crisis resources</p>
          <Link to="/emergency" className="btn btn-danger">Get Help</Link>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold mb-4">Quick Check-in</h3>
        <p className="mb-4">How are you feeling today?</p>
        <div className="flex space-x-2">
          {['😊', '🙂', '😐', '😔', '😰'].map((emoji, i) => (
            <button
              key={i}
              className="text-2xl p-2 hover:bg-gray-100 rounded"
              onClick={() => alert(`Thanks for sharing! Mood: ${emoji}`)}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard