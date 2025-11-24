// frontend/dicri-frontend/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

// 🔥 EXPORTAR AuthContext para que pueda ser importado
export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // { id, nombre, rol }
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Cargar datos de la sesión al inicio
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (token && userData) {
            setUser(JSON.parse(userData));
            setIsLoggedIn(true);
        }
        setIsLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await API.post('/auth/login', { email, password });
            const { token, id, nombre, rol } = response.data;
            
            // Guardar token y datos del usuario
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify({ id, nombre, rol }));
            
            setUser({ id, nombre, rol });
            setIsLoggedIn(true);
            return true;
        } catch (error) {
            console.error('Error de login:', error.response?.data?.mensaje || error.message);
            return false;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setIsLoggedIn(false);
    };

    return (
        <AuthContext.Provider value={{ user, isLoggedIn, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};