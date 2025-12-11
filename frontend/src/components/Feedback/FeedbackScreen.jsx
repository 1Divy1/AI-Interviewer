import { useState, useEffect } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { interviewApi } from '../../api/interviewApi'
import Button from '../common/Button'
import Spinner from '../common/Spinner'
import './FeedbackScreen.css'

function FeedbackScreen() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [feedback, setFeedback] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const topic = location.state?.topic || ''

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const data = await interviewApi.getFeedback(sessionId)
        setFeedback(data.feedback)
      } catch (err) {
        setError(err.message || 'Failed to generate feedback. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchFeedback()
  }, [sessionId])

  if (loading) {
    return (
      <div className="feedback-screen">
        <div className="feedback-loading">
          <Spinner size="large" text="Generating your personalized feedback..." />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="feedback-screen">
        <div className="container">
          <div className="feedback-error card card-lg fade-in">
            <div className="error-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h2>Something went wrong</h2>
            <p>{error}</p>
            <div className="error-actions">
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
              <Button variant="secondary" onClick={() => navigate('/')}>
                Start New Interview
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="feedback-screen">
      <div className="container">
        <div className="feedback-content fade-in">
          <div className="feedback-header">
            <div className="success-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="22 4 12 14.01 9 11.01" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h1>Interview Complete!</h1>
            {topic && <p className="feedback-topic">Topic: {topic}</p>}
          </div>

          <div className="feedback-card card card-lg">
            <h2>Your Feedback</h2>
            <div className="feedback-text">
              {feedback.split('\n').map((paragraph, index) => (
                paragraph.trim() && <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="feedback-actions">
            <Button size="large" onClick={() => navigate('/')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Start New Interview
            </Button>
            <Button variant="secondary" size="large" onClick={() => navigate('/history')}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              View All Sessions
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeedbackScreen
