import React from 'react'
import api from '../utils/api'

const Emergency = () => {
  const resources = [
    { name: '988 Suicide & Crisis Lifeline', phone: '988', description: 'Free 24/7 crisis support', available: '24/7' },
    { name: 'Crisis Text Line', text: '741741', textKeyword: 'HOME', description: 'Text-based crisis support', available: '24/7' },
    { name: 'Emergency Services', phone: '911', description: 'Medical emergencies', available: '24/7' },
    { name: 'NAMI Helpline', phone: '1-800-950-6264', description: 'Mental health information & support', available: 'Mon-Fri 10am-6pm ET' }
  ]

  const triggerAlert = async () => {
    try {
      await api.post('/emergency/alert', { level: 'critical', message: 'User requested emergency help' })
      alert('🚨 Emergency alert sent. Help is available.')
    } catch (err) {
      alert('Emergency resources are still available even if the alert failed to send.')
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-red-600 text-white text-center py-3 rounded mb-6">
        <p className="font-semibold">🚨 In Crisis? Call 988 or 911 immediately</p>
      </div>

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Emergency Mental Health Resources</h1>
        <p className="text-gray-600 mb-6">24/7 support is available. You are not alone.</p>

        <div className="flex justify-center space-x-4 mb-8">
          <button onClick={triggerAlert} className="btn btn-danger">
            🚨 I Need Help Now
          </button>
          <a href="tel:988" className="btn btn-primary">
            📞 Call 988
          </a>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {resources.map((resource, i) => (
          <div key={i} className="card">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg">{resource.name}</h3>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                {resource.available}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{resource.description}</p>

            <div className="space-y-2">
              {resource.phone && (
                <div className="flex items-center space-x-2">
                  <span className="text-blue-600">📞</span>
                  <a href={`tel:${resource.phone}`} className="text-blue-600 font-semibold hover:underline">
                    {resource.phone}
                  </a>
                </div>
              )}
              {resource.text && (
                <div className="flex items-center space-x-2">
                  <span className="text-green-600">💬</span>
                  <span className="font-semibold">
                    Text {resource.textKeyword || ''} to {resource.text}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 mb-2">Important Information</h3>
        <ul className="text-blue-800 text-sm space-y-1">
          <li>• All crisis lines are free and confidential</li>
          <li>• You don't need to be suicidal to reach out</li>
          <li>• Professional counselors are trained to help</li>
          <li>• Services available regardless of insurance or ability to pay</li>
        </ul>
      </div>
    </div>
  )
}

export default Emergency