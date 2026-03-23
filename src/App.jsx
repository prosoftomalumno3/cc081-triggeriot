import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import AppLayout from './components/layout/AppLayout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import CampaignsPage from './pages/CampaignsPage'
import LogsPage from './pages/LogsPage'
import SettingsPage from './pages/SettingsPage'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (<div className="min-h-screen bg-surface-primary flex items-center justify-center"><div className="text-center animate-fade-in"><div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-prosoftom-red to-prosoftom-red-dark flex items-center justify-center text-white font-bold text-lg mb-3 shadow-lg shadow-prosoftom-red/20">TI</div><p className="text-sm text-text-muted">Cargando...</p></div></div>)
  return user ? children : <Navigate to="/login" replace />
}
function PublicRoute({ children }) { const { user, loading } = useAuth(); if (loading) return null; return user ? <Navigate to="/dashboard" replace /> : children }

function App() {
  return (
    <BrowserRouter><AuthProvider>
      <Routes>
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/campaigns" element={<CampaignsPage />} />
          <Route path="/logs" element={<LogsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AuthProvider></BrowserRouter>
  )
}
export default App
