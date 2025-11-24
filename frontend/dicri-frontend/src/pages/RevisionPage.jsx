// frontend/dicri-frontend/src/pages/RevisionPage.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import {
    Container,
    Typography,
    Button,
    Grid,
    Paper,
    TextField,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    CircularProgress,
    Alert,
    Box
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const RevisionPage = () => {
    const { id } = useParams(); // Obtener ID del expediente desde la URL
    const navigate = useNavigate();
    
    const [expediente, setExpediente] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [justificacion, setJustificacion] = useState('');
    const [procesando, setProcesando] = useState(false);

    // Cargar datos del expediente
    useEffect(() => {
        const fetchExpediente = async () => {
            try {
                setLoading(true);
                const response = await API.get(`/expedientes/${id}`);  // ✅ Descomentar
                setExpediente(response.data);  // ✅ Descomentar
                
                setLoading(false);
            } catch (err) {
                console.error('Error al cargar expediente:', err);
                setError('Error al cargar el expediente.');
                setLoading(false);
            }
        };

        if (id) {
            fetchExpediente();
        }
    }, [id]);

    const handleDecision = async (nuevoEstado) => {
        // Validar justificación si es rechazo
        if (nuevoEstado === 'RECHAZADO' && !justificacion.trim()) {
            alert('Debe proporcionar una justificación para rechazar el expediente.');
            return;
        }

        setProcesando(true);
        
        try {
            await API.put(`/expedientes/revisar/${id}`, {
                nuevoEstado,
                justificacion_rechazo: nuevoEstado === 'RECHAZADO' ? justificacion : null
            });

            alert(`Expediente ${nuevoEstado === 'APROBADO' ? 'aprobado' : 'rechazado'} exitosamente.`);
            navigate('/dashboard');
            
        } catch (err) {
            console.error('Error al procesar decisión:', err);
            alert('Error al procesar la decisión: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setProcesando(false);
        }
    };

    if (loading) {
        return (
            <Container sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
                <CircularProgress />
            </Container>
        );
    }

    if (error) {
        return (
            <Container sx={{ mt: 4 }}>
                <Alert severity="error">{error}</Alert>
                <Button 
                    startIcon={<ArrowBackIcon />} 
                    onClick={() => navigate('/dashboard')}
                    sx={{ mt: 2 }}
                >
                    Volver al Dashboard
                </Button>
            </Container>
        );
    }

    if (!expediente) {
        return (
            <Container sx={{ mt: 4 }}>
                <Alert severity="info">Expediente no encontrado.</Alert>
                <Button 
                    startIcon={<ArrowBackIcon />} 
                    onClick={() => navigate('/dashboard')}
                    sx={{ mt: 2 }}
                >
                    Volver al Dashboard
                </Button>
            </Container>
        );
    }

    return (
        <Container component="main" maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ mb: 3 }}>
                <Button 
                    startIcon={<ArrowBackIcon />} 
                    onClick={() => navigate('/dashboard')}
                    sx={{ mb: 2 }}
                >
                    Volver al Dashboard
                </Button>
                <Typography variant="h4" component="h2" gutterBottom>
                    Revisión de Expediente #{expediente.ID_Expediente}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                    Registrado por: <strong>{expediente.Tecnico_Registro || 'N/A'}</strong>
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                    Fecha: {expediente.Fecha_Registro}
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Columna Izquierda: Datos y Decisión */}
                <Grid item xs={12} md={5}>
                    <Paper elevation={3} sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Datos Generales del Caso
                        </Typography>
                        <TextField
                            multiline
                            rows={6}
                            fullWidth
                            value={expediente.Datos_Generales}
                            InputProps={{ readOnly: true }}
                            sx={{ mb: 3 }}
                        />

                        {/* Panel de Decisión */}
                        <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>
                            Decisión de Revisión
                        </Typography>
                        <TextField
                            label="Justificación de Rechazo (Obligatoria si rechaza)"
                            multiline
                            rows={4}
                            fullWidth
                            value={justificacion}
                            onChange={(e) => setJustificacion(e.target.value)}
                            sx={{ mb: 2 }}
                            placeholder="Ingrese los motivos del rechazo..."
                        />
                        <Box sx={{ display: 'flex', gap: 1 }}>
                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<CheckIcon />}
                                onClick={() => handleDecision('APROBADO')}
                                disabled={procesando}
                                fullWidth
                            >
                                Aprobar
                            </Button>
                            <Button
                                variant="contained"
                                color="error"
                                startIcon={<CloseIcon />}
                                onClick={() => handleDecision('RECHAZADO')}
                                disabled={procesando}
                                fullWidth
                            >
                                Rechazar
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Columna Derecha: Detalle de Indicios */}
                <Grid item xs={12} md={7}>
                    <Paper elevation={3} sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Detalle de Indicios ({expediente.Indicios?.length || 0})
                        </Typography>
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                        <TableCell><strong>#</strong></TableCell>
                                        <TableCell><strong>Descripción</strong></TableCell>
                                        <TableCell><strong>Ubicación</strong></TableCell>
                                        <TableCell><strong>Color</strong></TableCell>
                                        <TableCell><strong>Tamaño</strong></TableCell>
                                        <TableCell><strong>Peso</strong></TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {expediente.Indicios && expediente.Indicios.length > 0 ? (
                                        expediente.Indicios.map((indicio, index) => (
                                            <TableRow key={indicio.ID_Indicio}>
                                                <TableCell>{index + 1}</TableCell>
                                                <TableCell>{indicio.Descripcion}</TableCell>
                                                <TableCell>{indicio.Ubicacion}</TableCell>
                                                <TableCell>{indicio.Color || '-'}</TableCell>
                                                <TableCell>{indicio.Tamanio || '-'}</TableCell>
                                                <TableCell>{indicio.Peso || '-'}</TableCell>
                                            </TableRow>
                                        ))
                                    ) : (
                                        <TableRow>
                                            <TableCell colSpan={6} align="center" sx={{ fontStyle: 'italic', color: 'gray' }}>
                                                No hay indicios registrados en este expediente.
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default RevisionPage;