import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import StartScreen from './components/StartScreen/StartScreen'
import InterviewScreen from './components/Interview/InterviewScreen'
import FeedbackScreen from './components/Feedback/FeedbackScreen'
import HistoryList from './components/History/HistoryList'
import SessionDetail from './components/History/SessionDetail'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<StartScreen />} />
        <Route path="/interview" element={<InterviewScreen />} />
        <Route path="/feedback/:sessionId" element={<FeedbackScreen />} />
        <Route path="/history" element={<HistoryList />} />
        <Route path="/history/:sessionId" element={<SessionDetail />} />
      </Routes>
    </Layout>
  )
}

export default App
