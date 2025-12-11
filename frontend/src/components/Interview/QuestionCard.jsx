import './QuestionCard.css'

function QuestionCard({ question, questionNumber }) {
  return (
    <div className="question-card card card-lg">
      <div className="question-header">
        <span className="question-number">Question {questionNumber}</span>
      </div>
      <p className="question-text">{question}</p>
    </div>
  )
}

export default QuestionCard
