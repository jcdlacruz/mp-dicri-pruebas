// frontend/dicri-frontend/src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { isLoggedIn, user, isLoading } = useAuth();

    if (isLoading) {
        return <div>Cargando...</div>; // O un spinner
    }

    if (!isLoggedIn) {
        return <Navigate to="/login" replace />;
    }
    
    // Si se especifican roles permitidos, verifica si el rol del usuario coincide
    if (allowedRoles && user && !allowedRoles.includes(user.rol)) {
        return <Navigate to="/unauthorized" replace />; // Página de Acceso Denegado
    }

    return <Outlet />; // Permite la navegación a la ruta hija
};

export default ProtectedRoute;