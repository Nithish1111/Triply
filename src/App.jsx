import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import CreateTripPage from './pages/CreateTripPage'
import TripPage from './pages/TripPage'
import JoinTripPage from './pages/JoinTripPage'
import ProfileCardPage from './pages/ProfileCardPage'
import VotingPage from './pages/VotingPage'
import ExpensesPage from './pages/ExpensesPage'
import SettlementPage from './pages/SettlementPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/join/:inviteCode" element={<JoinTripPage />} />

          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
          <Route path="/trips/new" element={<ProtectedRoute><CreateTripPage /></ProtectedRoute>} />
          <Route path="/trips/:tripId" element={<ProtectedRoute><TripPage /></ProtectedRoute>} />
          <Route path="/trips/:tripId/profile" element={<ProtectedRoute><ProfileCardPage /></ProtectedRoute>} />
          <Route path="/trips/:tripId/vote" element={<ProtectedRoute><VotingPage /></ProtectedRoute>} />
          <Route path="/trips/:tripId/expenses" element={<ProtectedRoute><ExpensesPage /></ProtectedRoute>} />
          <Route path="/trips/:tripId/settle" element={<ProtectedRoute><SettlementPage /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
