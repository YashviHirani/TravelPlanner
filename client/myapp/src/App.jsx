import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import TripPlanner from './pages/TripPlanner'
import TripDetail from './pages/TripDetail'
import Memories from './pages/Memories'
import MemoryJournal from './pages/MemoryJournal'
import SharedTrip from './pages/SharedTrip'

// Layout
import Navbar from './components/layout/Navbar'

// Protected route wrapper
function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/trip/share/:slug" element={<SharedTrip />} />

        {/* Protected routes */}
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Navbar />
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/trip/new" element={
          <PrivateRoute>
            <Navbar />
            <TripPlanner />
          </PrivateRoute>
        } />
        <Route path="/trip/:id" element={
          <PrivateRoute>
            <Navbar />
            <TripDetail />
          </PrivateRoute>
        } />
        <Route path="/memories" element={
          <PrivateRoute>
            <Navbar />
            <Memories />
          </PrivateRoute>
        } />
        <Route path="/memories/:tripId" element={
          <PrivateRoute>
            <Navbar />
            <MemoryJournal />
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}