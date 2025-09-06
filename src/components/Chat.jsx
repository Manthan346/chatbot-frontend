import React, { useState, useEffect } from 'react'
import { useApp } from '../App'
import api from '../utils/api'
import { useNavigate } from 'react-router-dom'

const Chat = () => {
  const { user } = useApp()
  const navigate = useNavigate()
  const [conversations, setConversations] = useState([])
  const [selectedConvId, setSelectedConvId] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    if (selectedConvId) {
      const conv = conversations.find(c => c.id === selectedConvId)
      if (conv) setMessages(conv.messages)
      else setMessages([])
    } else {
      setMessages([])
    }
  }, [selectedConvId, conversations])

  async function fetchConversations() {
    try {
      const res = await api.get('/chat/history')
      if (res.data.success) {
        if (res.data.conversations.length === 0) {
          const createRes = await api.post('/chat/conversation', { title: 'New Chat' })
          if (createRes.data.success) {
            setConversations([createRes.data.conversation])
            setSelectedConvId(createRes.data.conversation.id)
          }
        } else {
          setConversations(res.data.conversations)
          setSelectedConvId(res.data.conversations[0].id)
        }
      }
    } catch (error) {
      console.error('Failed to load conversations:', error)
    }
  }

  const createNewConversation = async () => {
    try {
      const createRes = await api.post('/chat/conversation', { title: 'New Chat' })
      if (createRes.data.success) {
        setConversations(prev => [...prev, createRes.data.conversation])
        setSelectedConvId(createRes.data.conversation.id)
      }
    } catch (error) {
      alert('Failed to create conversation.')
      console.error('Create conversation error:', error)
    }
  }

  const sendMessage = async () => {
    if (!input.trim()) return
    if (!selectedConvId) {
      alert('Please select a conversation before sending a message.')
      return
    }

    const newMsg = {
      id: Date.now().toString(),
      sender: 'user',
      content: input,
      timestamp: new Date().toISOString()
    }

    // Show user message immediately
    setMessages(prev => [...prev, newMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await api.post('/chat/message', {
        conversationId: selectedConvId,
        message: newMsg
      })

      if (res.data.success) {
        const updatedConv = res.data.conversation

        // ✅ Merge new messages safely (no overwrite)
        setMessages(prev => {
          const existingIds = new Set(prev.map(m => m.id))
          const newOnes = updatedConv.messages.filter(m => !existingIds.has(m.id))
          return [...prev, ...newOnes]
        })

        setConversations(prev =>
          prev.map(c => (c.id === selectedConvId ? updatedConv : c))
        )

        // 🚨 Crisis detection
        const lastMsg = updatedConv.messages.slice(-1)[0]
        if (
          lastMsg?.metadata?.crisisDetection?.riskLevel === 'critical' ||
          /suicide|harm|kill|end it all/i.test(lastMsg?.content)
        ) {
          alert('🚨 Crisis support activated. Redirecting to emergency resources.')
          navigate('/emergency')
        }
      } else {
        alert('Message not saved: ' + (res.data.message || 'Unknown error'))
      }
    } catch (error) {
      alert(
        'Failed to send message: ' +
          (error.response?.data?.message || error.message || 'Unknown error')
      )
      console.error('Send message error:', error.response || error.message || error)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex max-w-7xl mx-auto h-[calc(100vh-2rem)] border rounded shadow-lg overflow-hidden">
      <aside className="w-72 border-r bg-gray-100 overflow-y-auto p-6 flex flex-col">
        <button
          onClick={createNewConversation}
          className="mb-4 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
        >
          + New Conversation
        </button>

        <h2 className="font-semibold mb-4">Conversations</h2>
        {conversations.length === 0 && <p>No conversations yet</p>}
        {conversations.map(conv => (
          <button
            key={conv.id}
            onClick={() => setSelectedConvId(conv.id)}
            className={`block w-full mb-3 text-left px-4 py-3 rounded transition ${
              conv.id === selectedConvId ? 'bg-blue-600 text-white' : 'hover:bg-blue-200'
            }`}
          >
            <div className="font-medium truncate">{conv.title || 'Untitled'}</div>
            <div className="text-xs opacity-70">
              {new Date(conv.updatedAt).toLocaleString()}
            </div>
          </button>
        ))}
      </aside>

      <section className="flex-1 flex flex-col bg-white">
        <header className="border-b p-6 bg-blue-600 text-white flex justify-between items-center">
          <h2 className="text-xl font-semibold">💬 Mental Health Chat</h2>
          <button
            onClick={() => navigate('/emergency')}
            className="bg-red-600 hover:bg-red-700 rounded px-4 py-2 font-medium transition"
          >
            🆘 Emergency Help
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && (
            <div className="text-gray-500 text-center mt-10">
              Select a conversation or start chatting
            </div>
          )}

          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs md:max-w-lg px-5 py-4 rounded-lg shadow ${
                  msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-900'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>
                <small className="block mt-1 text-xs opacity-70">
                  {new Date(msg.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </small>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-200 px-5 py-4 rounded-lg animate-pulse">
                AI is typing...
              </div>
            </div>
          )}
        </main>

        <footer className="border-t p-6 flex space-x-4">
          <textarea
            className="flex-1 border rounded px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Type your message here... (Enter to send)"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
            rows={3}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded transition disabled:opacity-50"
            onClick={sendMessage}
            disabled={loading || !input.trim()}
          >
            Send
          </button>
        </footer>
      </section>
    </div>
  )
}

export default Chat
