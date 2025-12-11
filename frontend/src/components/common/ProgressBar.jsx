import './ProgressBar.css'

function ProgressBar({ current, total }) {
  const percentage = (current / total) * 100

  return (
    <div className="progress-container">
      <div className="progress-header">
        <span className="progress-label">Question {current} of {total}</span>
        <span className="progress-percentage">{Math.round(percentage)}%</span>
      </div>
      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

export default ProgressBar
