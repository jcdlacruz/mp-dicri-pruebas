// frontend/dicri-frontend/src/App.jsx

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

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
          {/* Rutas Públicas */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />

          {/* Rutas Protegidas (Requiere solo estar logueado) */}
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/expedientes/nuevo" element={<ExpedienteFormPage />} />
            <Route path="/expedientes/editar/:id" element={<ExpedienteFormPage />} />
          </Route>

          {/* Rutas Protegidas (Requiere rol de Coordinador) */}
          <Route element={<ProtectedRoute allowedRoles={['Coordinador']} />}>
            <Route path="/revision" element={<RevisionPage />} />
            <Route path="/reportes" element={<ReportesPage />} />
          </Route>

          {/* Ruta Catch-all (404) */}
          <Route path="*" element={<h1>404 | Página No Encontrada</h1>} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;