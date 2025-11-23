// frontend/dicri-frontend/src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
    Container,
    TextField,
    Button,
    Typography,
    Box,
    Card,
    CircularProgress,
    Alert
} from '@mui/material';
import LockOpenIcon from '@mui/icons-material/LockOpen';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [loginError, setLoginError] = useState(null);
    
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setLoginError(null);

        const success = await login(email, password);
        
        if (success) {
            navigate('/dashboard');
        } else {
            setLoginError('Credenciales inválidas o error de conexión. Intente de nuevo.');
        }
        setLoading(false);
    };

    return (
        <Container 
                    component="main" 
                    maxWidth="xs"
                    sx={{
                        height: '100vh',             // 1. Asegura la altura total de la vista
                        display: 'flex',             // 2. Habilita Flexbox
                        flexDirection: 'column',     // 3. Permite alinear el contenido como una columna
                        justifyContent: 'center',    // 4. Centra verticalmente el contenido
                        alignItems: 'center',        // 5. Centra horizontalmente el contenido
                        padding: 0                   // Opcional: Elimina padding si es necesario
                    }}
                >
                <Card sx={{ p: 4, width: '100%' }}>
                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
                        <LockOpenIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                        <Typography component="h1" variant="h5">
                            Acceso DICRI
                        </Typography>
                    </Box>
                    
                    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
                        {loginError && <Alert severity="error" sx={{ mb: 2 }}>{loginError}</Alert>}

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="email"
                            label="Correo Electrónico"
                            name="email"
                            autoComplete="email"
                            autoFocus
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={loading}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Contraseña"
                            type="password"
                            id="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                        />
                        
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2 }}
                            disabled={loading}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Iniciar Sesión'}
                        </Button>
                    </Box>
                </Card>
        </Container>
    );
};

export default LoginPage;