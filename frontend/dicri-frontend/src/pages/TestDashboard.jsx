// frontend/dicri-frontend/src/pages/TestDashboard.jsx
import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { Container, Typography, Button, Box } from '@mui/material';

const TestDashboard = () => {
    const [resultado, setResultado] = useState(null);
    const [error, setError] = useState(null);

    const testAPI = async () => {
        console.log('🧪 Iniciando test...');
        
        try {
            // 🔥 TEST 1: SIN parámetros
            console.log('📤 Test 1: Sin parámetros');
            const response1 = await API.get('/expedientes/reporte');
            console.log('✅ Respuesta Test 1:', response1.data);
            
            // 🔥 TEST 2: CON estado vacío explícito
            console.log('📤 Test 2: Con estado vacío');
            const response2 = await API.get('/expedientes/reporte', {
                params: { estado: '' }
            });
            console.log('✅ Respuesta Test 2:', response2.data);
            
            // 🔥 TEST 3: CON estado REVISION
            console.log('📤 Test 3: Con estado REVISION');
            const response3 = await API.get('/expedientes/reporte', {
                params: { estado: 'REVISION' }
            });
            console.log('✅ Respuesta Test 3:', response3.data);
            
            setResultado({
                test1: response1.data,
                test2: response2.data,
                test3: response3.data
            });
            
        } catch (err) {
            console.error('❌ Error en test:', err);
            setError(err.message);
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                🧪 Test de API - Expedientes
            </Typography>
            
            <Box sx={{ mb: 3 }}>
                <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={testAPI}
                >
                    Ejecutar Tests
                </Button>
            </Box>

            {error && (
                <Box sx={{ p: 2, bgcolor: 'error.light', color: 'white', mb: 2 }}>
                    <Typography>Error: {error}</Typography>
                </Box>
            )}

            {resultado && (
                <Box sx={{ p: 2, bgcolor: 'background.paper', border: 1 }}>
                    <Typography variant="h6">Resultados:</Typography>
                    <pre style={{ overflow: 'auto' }}>
                        {JSON.stringify(resultado, null, 2)}
                    </pre>
                </Box>
            )}
        </Container>
    );
};

export default TestDashboard;