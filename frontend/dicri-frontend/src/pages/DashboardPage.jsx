// frontend/dicri-frontend/src/pages/DashboardPage.jsx

import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { 
    Container, Typography, Box, Alert, CircularProgress,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button 
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DashboardPage = () => {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    
    const [expedientes, setExpedientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchExpedientes = async () => {
        if (!user || !user.rol) {
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);
        
        // Determina el filtro: Coordinador='REVISION', Técnico='' (todos sus expedientes)
        const estadoFiltro = user.rol === 'Coordinador' ? 'REVISION' : ''; 
        
        try {
            const params = estadoFiltro ? { estado: estadoFiltro } : {};
            
            const response = await API.get('/expedientes/reporte', { params });
            
            if (Array.isArray(response.data)) {
                setExpedientes(response.data);
            } else {
                setExpedientes([]);
                console.error("API devolvió datos en formato incorrecto (no array):", response.data);
            }

        } catch (err) {
            console.error("Error al cargar expedientes:", err);
            setError('Error al cargar la lista de expedientes.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user && user.rol) {
            fetchExpedientes();
        } else {
            setLoading(false);
        }
    }, [user]);

    // Título y encabezado de acción
    const dashboardTitle = 
        user?.rol === 'Coordinador' 
        ? 'Expedientes Pendientes de Revisión' 
        : `Mis Expedientes Registrados`;
        
    const actionHeader = user?.rol === 'Coordinador' ? 'Acción de Revisión' : 'Acciones de Edición';

    return (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <FolderIcon color="primary" sx={{ fontSize: 40 }} />
                    <Typography variant="h4" fontWeight="bold">
                        {dashboardTitle}
                    </Typography>
                </Box>
                {user?.rol === 'Tecnico' && (
                    <Button
                        variant="contained"
                        color="success"
                        startIcon={<AddCircleOutlineIcon />}
                        onClick={() => navigate('/expedientes/nuevo')}
                    >
                        Registrar Nuevo Expediente
                    </Button>
                )}
            </Box>
            
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Paper elevation={3} sx={{ p: 2 }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#f5ffef' }}>
                                <TableCell>ID</TableCell>
                                <TableCell>Datos Generales</TableCell>
                                <TableCell>Técnico</TableCell>
                                <TableCell>Fecha Registro</TableCell>
                                <TableCell>Estado</TableCell>
                                <TableCell>Indicios</TableCell>
                                <TableCell>{actionHeader}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {loading && (
                                <TableRow>
                                    <TableCell colSpan={7} align="center">
                                        <CircularProgress size={24} />
                                    </TableCell>
                                </TableRow>
                            )}
                            
                            {!loading && expedientes.length > 0 && expedientes.map((expediente) => (
                                <TableRow key={expediente.ID_Expediente} hover> 
                                    <TableCell>{expediente.ID_Expediente}</TableCell>
                                    <TableCell sx={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {expediente.Datos_Generales}
                                    </TableCell>
                                    <TableCell>{expediente.Tecnico_Registro}</TableCell>
                                    <TableCell>{expediente.Fecha_Registro}</TableCell>
                                    <TableCell>
                                        <Box component="span" sx={{
                                            color: expediente.Estado === 'REVISION' ? 'orange' : 
                                                   expediente.Estado === 'APROBADO' ? 'green' : 
                                                   expediente.Estado === 'RECHAZADO' ? 'red' : 'blue',
                                            fontWeight: 'bold'
                                        }}>
                                            {expediente.Estado}
                                        </Box>
                                    </TableCell>
                                    <TableCell>{expediente.Total_Indicios}</TableCell>
                                    <TableCell>
                                        {/* Acciones de Coordinador */}
                                        {user?.rol === 'Coordinador' && expediente.Estado === 'REVISION' && (
                                            <Button 
                                                size="small" 
                                                variant="contained" 
                                                color="primary" 
                                                startIcon={<CheckCircleIcon />}
                                                onClick={() => navigate(`/expedientes/revisar/${expediente.ID_Expediente}`)}
                                            >
                                                Revisar
                                            </Button>
                                        )}
                                        {/* Acciones de Técnico */}
                                        {user?.rol === 'Tecnico' && (
                                            <Button 
                                                size="small" 
                                                variant="outlined" 
                                                color="info" 
                                                onClick={() => navigate(`/expedientes/editar/${expediente.ID_Expediente}`)}
                                            >
                                                Ver/Editar
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                            
                            {!loading && expedientes.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={7} align="center" sx={{ fontStyle: 'italic', color: 'gray' }}>
                                        No hay expedientes para mostrar en este momento.
                                    </TableCell>
                                </TableRow>
                            )}

                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Container>
    );
};

export default DashboardPage;