// frontend/dicri-frontend/src/services/api.js
import axios from 'axios';

// Usamos la variable de entorno configurada
const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL, 
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor: Inyecta el token en cada solicitud saliente
API.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    
    // 🔍 DEBUG: Ver qué parámetros se están enviando
    console.log('📤 REQUEST:', config.method.toUpperCase(), config.url);
    console.log('📦 Params:', config.params);
    
    return config;
}, error => {
    return Promise.reject(error);
});

// Interceptor: Maneja respuestas de error 401 (No autorizado)
API.interceptors.response.use(response => response, error => {
    if (error.response && error.response.status === 401) {
        // Si el token expira o es inválido, forzamos el logout
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login'; // Redirige al login
    }
    return Promise.reject(error);
});

export default API;