import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { interviewApi } from '../../api/interviewApi'
import Spinner from '../common/Spinner'
import Button from '../common/Button'
import './HistoryList.css'

function HistoryList() {
  const [sessions, setSessions] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const data = await interviewApi.getAllSessions()
        setSessions(data.sessions || {})
      } catch (err) {
        setError(err.message || 'Failed to load sessions.')
      } finally {
        setLoading(false)
      }
    }

    fetchSessions()
  }, [])

  if (loading) {
    return (
      <div className="history-screen">
        <div className="history-loading">
          <Spinner size="medium" text="Loading sessions..." />
        </div>
      </div>
    )
  }

  const sessionEntries = Object.entries(sessions)
  const isEmpty = sessionEntries.length === 0

  return (
    <div className="history-screen">
      <div className="container">
        <div className="history-header fade-in">
          <h1>Past Sessions</h1>
          <p>Review your completed interview sessions</p>
        </div>

        {error && (
          <div className="history-error fade-in">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </div>
        )}

        {isEmpty && !error ? (
          <div className="history-empty card card-lg fade-in">
            <div className="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h2>No sessions yet</h2>
            <p>Complete your first interview to see it here.</p>
            <Link to="/">
              <Button>Start an Interview</Button>
            </Link>
          </div>
        ) : (
          <div className="sessions-list">
            {sessionEntries.map(([id, session], index) => (
              <Link
                key={id}
                to={`/history/${id}`}
                className="session-card card fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="session-info">
                  <h3 className="session-topic">{session.topic}</h3>
                  <div className="session-meta">
                    <span className="session-id">Session #{id}</span>
                    <span className="session-questions">
                      {session.questions?.length || 0} questions
                    </span>
                  </div>
                </div>
                <div className="session-arrow">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default HistoryList
