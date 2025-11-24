// frontend/dicri-frontend/src/App.jsx

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Vistas
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ExpedienteFormPage from './pages/ExpedienteFormPage';
import RevisionPage from './pages/RevisionPage';
import ReportesPage from './pages/ReportesPage';
import UnauthorizedPage from './pages/UnauthorizedPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Rutas Públicas (sin Navbar) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          
          {/* Rutas Protegidas (con Navbar) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<><Navbar /><DashboardPage /></>} />
            <Route path="/expedientes/nuevo" element={<><Navbar /><ExpedienteFormPage /></>} />
            <Route path="/expedientes/editar/:id" element={<><Navbar /><ExpedienteFormPage /></>} />
            <Route path="/reportes" element={<><Navbar /><ReportesPage /></>} />
          </Route>

          {/* Rutas Protegidas (Requiere rol de Coordinador) */}
          <Route element={<ProtectedRoute allowedRoles={['Coordinador']} />}>
            <Route path="/expedientes/revisar/:id" element={<><Navbar /><RevisionPage /></>} />
          </Route>

          {/* Ruta Catch-all (404) */}
          <Route path="*" element={<h1>404 | Página No Encontrada</h1>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;