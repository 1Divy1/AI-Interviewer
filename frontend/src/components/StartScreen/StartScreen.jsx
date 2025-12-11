import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { interviewApi } from '../../api/interviewApi'
import Button from '../common/Button'
import './StartScreen.css'

function StartScreen() {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!topic.trim()) return

    setLoading(true)
    setError('')

    try {
      const data = await interviewApi.startInterview(topic.trim())
      navigate('/interview', {
        state: {
          sessionId: data.session_id,
          question: data.question,
          topic: topic.trim()
        }
      })
    } catch (err) {
      setError(err.message || 'Failed to start interview. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="start-screen">
      <div className="start-content fade-in">
        <div className="start-header">
          <div className="start-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h1>AI Interviewer</h1>
          <p className="start-description">
            Practice your interview skills with AI-powered questions.
            Enter a topic below to begin your personalized interview session.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="start-form">
          <div className="input-group">
            <label htmlFor="topic" className="input-label">Interview Topic</label>
            <input
              id="topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Machine Learning, React Hooks, System Design..."
              className="topic-input"
              disabled={loading}
              autoFocus
            />
          </div>

          {error && (
            <div className="error-message">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <Button
            type="submit"
            size="large"
            fullWidth
            disabled={!topic.trim()}
            loading={loading}
          >
            Start Interview
          </Button>
        </form>

        <div className="start-info">
          <div className="info-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4M12 8h.01" />
            </svg>
            <span>4 questions per session</span>
          </div>
          <div className="info-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Personalized feedback</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StartScreen
