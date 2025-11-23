// frontend/dicri-frontend/src/pages/UnauthorizedPage.jsx
import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import GppBadIcon from '@mui/icons-material/GppBad';
import { useNavigate } from 'react-router-dom';

const UnauthorizedPage = () => {
    const navigate = useNavigate();
    
    return (
        <Container component="main" maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
            <Box sx={{ p: 4, border: '1px solid #ccc', borderRadius: 2 }}>
                <GppBadIcon color="error" sx={{ fontSize: 80, mb: 2 }} />
                <Typography variant="h3" component="h1" gutterBottom>
                    Acceso Denegado (403)
                </Typography>
                <Typography variant="body1" sx={{ mb: 4 }}>
                    Su rol actual **no tiene permiso** para acceder a esta página.
                </Typography>
                <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={() => navigate('/dashboard')}
                >
                    Volver al Dashboard
                </Button>
            </Box>
        </Container>
    );
};

export default UnauthorizedPage;