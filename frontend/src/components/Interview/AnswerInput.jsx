import Button from '../common/Button'
import './AnswerInput.css'

function AnswerInput({
  value,
  onChange,
  onSubmit,
  isSubmitting,
  isLastQuestion,
  error
}) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      onSubmit()
    }
  }

  return (
    <div className="answer-input-container card card-lg">
      <label htmlFor="answer" className="answer-label">Your Answer</label>
      <textarea
        id="answer"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your answer here..."
        className="answer-textarea"
        rows={5}
        disabled={isSubmitting}
        autoFocus
      />

      {error && (
        <div className="answer-error">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          {error}
        </div>
      )}

      <div className="answer-footer">
        <span className="answer-hint">
          Press <kbd>Cmd</kbd> + <kbd>Enter</kbd> to submit
        </span>
        <Button
          onClick={onSubmit}
          disabled={!value.trim()}
          loading={isSubmitting}
          size="medium"
        >
          {isLastQuestion ? 'Finish Interview' : 'Continue'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Button>
      </div>
    </div>
  )
}

export default AnswerInput
