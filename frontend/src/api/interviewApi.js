const BASE_URL = 'http://localhost:8000'

async function handleResponse(response) {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'An error occurred' }))
    throw new Error(error.detail || `HTTP error ${response.status}`)
  }
  return response.json()
}

export const interviewApi = {
  startInterview: async (topic) => {
    const response = await fetch(`${BASE_URL}/interview/start`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    })
    return handleResponse(response)
  },

  submitAnswer: async (sessionId, userAnswer) => {
    const response = await fetch(`${BASE_URL}/interview/next`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId, user_answer: userAnswer })
    })
    return handleResponse(response)
  },

  getFeedback: async (sessionId) => {
    const response = await fetch(`${BASE_URL}/interview/feedback/${sessionId}`)
    return handleResponse(response)
  },

  getAllSessions: async () => {
    const response = await fetch(`${BASE_URL}/session/`)
    return handleResponse(response)
  },

  getSession: async (sessionId) => {
    const response = await fetch(`${BASE_URL}/session/${sessionId}`)
    return handleResponse(response)
  }
}
