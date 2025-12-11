import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { interviewApi } from '../../api/interviewApi'
import Spinner from '../common/Spinner'
import Button from '../common/Button'
import './SessionDetail.css'

function SessionDetail() {
  const { sessionId } = useParams()
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const data = await interviewApi.getSession(sessionId)
        setSession(data)
      } catch (err) {
        setError(err.message || 'Failed to load session.')
      } finally {
        setLoading(false)
      }
    }

    fetchSession()
  }, [sessionId])

  if (loading) {
    return (
      <div className="detail-screen">
        <div className="detail-loading">
          <Spinner size="medium" text="Loading session..." />
        </div>
      </div>
    )
  }

  if (error || !session) {
    return (
      <div className="detail-screen">
        <div className="container">
          <div className="detail-error card card-lg fade-in">
            <div className="error-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            <h2>Session not found</h2>
            <p>{error || 'This session does not exist or has been removed.'}</p>
            <Link to="/history">
              <Button>Back to History</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const questions = session.questions || []
  const answers = session.answers || []

  return (
    <div className="detail-screen">
      <div className="container">
        <div className="detail-header fade-in">
          <Link to="/history" className="back-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to History
          </Link>
          <div className="detail-title">
            <h1>{session.topic}</h1>
            <span className="detail-badge">Session #{sessionId}</span>
          </div>
        </div>

        <div className="qa-list">
          {questions.map((question, index) => (
            <div key={index} className="qa-item card fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="qa-question">
                <span className="qa-label">Question {index + 1}</span>
                <p>{question}</p>
              </div>
              {answers[index] && (
                <div className="qa-answer">
                  <span className="qa-label">Your Answer</span>
                  <p>{answers[index]}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {session.feedback && (
          <div className="feedback-section card card-lg fade-in" style={{ animationDelay: `${questions.length * 100}ms` }}>
            <div className="feedback-header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2>Feedback</h2>
            </div>
            <div className="feedback-content">
              {session.feedback.split('\n').map((paragraph, index) => (
                paragraph.trim() && <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        <div className="detail-actions fade-in">
          <Link to="/">
            <Button size="large">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Start New Interview
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default SessionDetail
