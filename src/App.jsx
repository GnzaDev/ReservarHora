import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthAPI } from './hooks/useAuthAPI'
import LandingPage from './components/LandingPage'
import ReservationFlow from './components/ReservationFlow'
import ProfessionalLogin from './components/ProfessionalLogin'
import ProfessionalDashboard from './components/ProfessionalDashboard'

function App() {
  const [currentView, setCurrentView] = useState('landing')
  const { user, loading } = useAuthAPI()

  const handleStartReservation = () => {
    setCurrentView('reservation')
  }

  const handleBackToLanding = () => {
    setCurrentView('landing')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Cargando...</p>
        </div>
      </div>
    )
  }

  // Renderizar la vista actual
  if (currentView === 'reservation') {
    return (
      <div>
        <button
          onClick={handleBackToLanding}
          className="fixed top-4 left-4 z-50 btn-secondary"
        >
          ← Volver al inicio
        </button>
        <ReservationFlow />
      </div>
    )
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Ruta principal - Landing Page */}
          <Route 
            path="/" 
            element={<LandingPage onStartReservation={handleStartReservation} />} 
          />
          
          {/* Ruta para el flujo de reservas */}
          <Route 
            path="/reservar" 
            element={<ReservationFlow />} 
          />
          
          {/* Ruta de login profesional */}
          <Route 
            path="/profesional" 
            element={<ProfessionalLogin />} 
          />
          
          {/* RUTA PRIVADA: Dashboard solo accesible por URL directa */}
          <Route 
            path="/dashboard" 
            element={
              user ? (
                <ProfessionalDashboard />
              ) : (
                <Navigate to="/profesional" replace />
              )
            } 
          />
          
          {/* Ruta por defecto - redirigir a landing */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App