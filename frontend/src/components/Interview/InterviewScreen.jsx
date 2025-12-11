import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { interviewApi } from '../../api/interviewApi'
import ProgressBar from '../common/ProgressBar'
import QuestionCard from './QuestionCard'
import AnswerInput from './AnswerInput'
import './InterviewScreen.css'

const TOTAL_QUESTIONS = 4

function InterviewScreen() {
  const location = useLocation()
  const navigate = useNavigate()

  const [sessionId, setSessionId] = useState(null)
  const [topic, setTopic] = useState('')
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [questionNumber, setQuestionNumber] = useState(1)
  const [answer, setAnswer] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (location.state) {
      setSessionId(location.state.sessionId)
      setCurrentQuestion(location.state.question)
      setTopic(location.state.topic)
    } else {
      navigate('/')
    }
  }, [location.state, navigate])

  const handleSubmit = async () => {
    if (!answer.trim() || isSubmitting) return

    setIsSubmitting(true)
    setError('')

    try {
      if (questionNumber < TOTAL_QUESTIONS) {
        const data = await interviewApi.submitAnswer(sessionId, answer.trim())
        setCurrentQuestion(data.question)
        setQuestionNumber((prev) => prev + 1)
        setAnswer('')
      } else {
        // For the last question, submit the answer (backend stores it but throws error
        // because there's no Q5), then navigate to feedback
        try {
          await interviewApi.submitAnswer(sessionId, answer.trim())
        } catch {
          // Expected error - backend stores the answer but throws because no next question
        }
        navigate(`/feedback/${sessionId}`, { state: { topic } })
      }
    } catch (err) {
      setError(err.message || 'Failed to submit answer. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!sessionId) {
    return null
  }

  return (
    <div className="interview-screen">
      <div className="container">
        <div className="interview-header fade-in">
          <div className="topic-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
            </svg>
            {topic}
          </div>
          <ProgressBar current={questionNumber} total={TOTAL_QUESTIONS} />
        </div>

        <div className="interview-content slide-up">
          <QuestionCard
            question={currentQuestion}
            questionNumber={questionNumber}
          />

          <AnswerInput
            value={answer}
            onChange={setAnswer}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            isLastQuestion={questionNumber === TOTAL_QUESTIONS}
            error={error}
          />
        </div>
      </div>
    </div>
  )
}

export default InterviewScreen
