// frontend/dicri-frontend/src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { 
    Container, 
    Typography, 
    Button, 
    CircularProgress, 
    Alert, 
    Box, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Paper 
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SendIcon from '@mui/icons-material/Send';

const DashboardPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [expedientes, setExpedientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // En una aplicación real, se usarían fechas de inicio y fin aquí.
        // Aquí simulamos una consulta amplia para poblar el dashboard.
        const today = new Date().toISOString().split('T')[0];
        const lastMonth = new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0];
        
        const estadoFiltro = user?.rol === 'Coordinador' ? 'REVISION' : ''; // Coordinador ve solo REVISION
        
        const fetchExpedientes = async () => {
            try {
                const response = await API.get('/expedientes/reporte', {
                    params: {
                        fechaInicio: lastMonth,
                        fechaFin: today,
                        estado: estadoFiltro // Filtra por REVISION para Coordinador
                    }
                });
                setExpedientes(response.data);
            } catch (err) {
                setError('Error al cargar la lista de expedientes.');
            } finally {
                setLoading(false);
            }
        };

        fetchExpedientes();
    }, [user]);

    const handleSendToReview = async (id) => {
        // Lógica para enviar a REVISION (PUT /expedientes/:id/revision)
        if (window.confirm(`¿Seguro que desea enviar el expediente #${id} a revisión?`)) {
            try {
                setLoading(true);
                await API.put(`/expedientes/${id}/revision`);
                alert('Expediente enviado a revisión.');
                // Recargar lista
                setExpedientes(expedientes.filter(exp => exp.ID_Expediente !== id)); 
            } catch (err) {
                alert('Error al enviar: ' + (err.response?.data?.mensaje || err.message));
            } finally {
                setLoading(false);
            }
        }
    };

    const handleViewExpediente = (expediente) => {
        if (user.rol === 'Coordinador' && expediente.Estado === 'REVISION') {
            navigate(`/revision/${expediente.ID_Expediente}`);
        } else {
            // Asume que la edición y vista de indicios se maneja en esta ruta
            navigate(`/expedientes/editar/${expediente.ID_Expediente}`); 
        }
    };


    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" component="h1">
                    {user?.rol === 'Coordinador' ? 'Expedientes Pendientes de Revisión' : 'Mi Dashboard de Expedientes'}
                </Typography>
                
                {user?.rol === 'Tecnico' && (
                    <Button 
                        variant="contained" 
                        color="primary" 
                        startIcon={<AddIcon />}
                        onClick={() => navigate('/expedientes/nuevo')}
                    >
                        Crear Nuevo Expediente
                    </Button>
                )}
            </Box>

            {loading && <Box sx={{ display: 'flex', justifyContent: 'center' }}><CircularProgress /></Box>}
            {error && <Alert severity="error">{error}</Alert>}

            {!loading && expedientes.length > 0 && (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Técnico</TableCell>
                                <TableCell>Fecha Registro</TableCell>
                                <TableCell>Estado</TableCell>
                                <TableCell>Acciones</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {expedientes.map((exp) => (
                                <TableRow key={exp.ID_Expediente}>
                                    <TableCell>{exp.ID_Expediente}</TableCell>
                                    <TableCell>{exp.Tecnico_Registro}</TableCell>
                                    <TableCell>{new Date(exp.Fecha_Registro).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ color: exp.Estado === 'RECHAZADO' ? 'red' : exp.Estado === 'APROBADO' ? 'green' : 'blue' }}>
                                            {exp.Estado}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Button size="small" startIcon={<VisibilityIcon />} onClick={() => handleViewExpediente(exp)}>
                                            {user?.rol === 'Coordinador' ? 'Revisar' : 'Ver/Editar'}
                                        </Button>
                                        {user?.rol === 'Tecnico' && exp.Estado === 'REGISTRADO' && (
                                            <Button size="small" startIcon={<SendIcon />} onClick={() => handleSendToReview(exp.ID_Expediente)} sx={{ ml: 1 }}>
                                                Enviar a Revisión
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            {!loading && expedientes.length === 0 && (
                <Alert severity="info">No hay expedientes {user?.rol === 'Coordinador' ? 'pendientes de revisión' : 'registrados'} en este momento.</Alert>
            )}
        </Container>
    );
};

export default DashboardPage;