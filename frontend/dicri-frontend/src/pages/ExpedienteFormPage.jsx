// frontend/dicri-frontend/src/pages/ExpedienteFormPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import {
    Container, TextField, Button, Typography, Box, Alert, CircularProgress,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';
import SendIcon from '@mui/icons-material/Send';
import DescriptionIcon from '@mui/icons-material/Description';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';

const ExpedienteFormPage = () => {
    const navigate = useNavigate();
    
    // Estado para datos del Expediente
    const [datosGenerales, setDatosGenerales] = useState('');
    const [expedienteId, setExpedienteId] = useState(null); 
    const [indicios, setIndicios] = useState([]);
    const [nuevoIndicio, setNuevoIndicio] = useState({ descripcion: '', ubicacion: '', color: '',  tamanio: '', peso: ''});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    // --- Lógica del Formulario (sin cambios en la funcionalidad) ---
    // (Funciones handleSubmitExpediente, handleAddIndicio, handleSendToReview...)
    const handleSubmitExpediente = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccessMessage(null);

        if (!datosGenerales) {
            setError('Debe ingresar los datos generales del caso para iniciar.');
            setLoading(false);
            return;
        }

        try {
            const expResponse = await API.post('/expedientes', { datos_generales: datosGenerales });
            const newExpId = expResponse.data.id;
            
            setExpedienteId(newExpId);
            setSuccessMessage(`Expediente #${newExpId} creado. ID: ${newExpId}. Puede empezar a agregar indicios.`);
        } catch (err) {
            setError('Error al crear el expediente: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleAddIndicio = async () => {
        if (!expedienteId) {
            alert('ERROR: Primero debe guardar los datos generales del expediente.');
            return;
        }
        
        if (!nuevoIndicio.descripcion || !nuevoIndicio.ubicacion) {
            alert('La descripción y ubicación del indicio son obligatorias.');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Llama a la API para registrar el indicio (PASA EL OBJETO COMPLETO)
            await API.post(`/expedientes/${expedienteId}/indicios`, nuevoIndicio);
            
            // Actualiza la lista LOCAL con el indicio recién guardado
            setIndicios([...indicios, nuevoIndicio]);
            
            // Limpia el formulario de indicio para el siguiente registro
            setNuevoIndicio({ descripcion: '', ubicacion: '', color: '', tamanio: '', peso: '' });
            setSuccessMessage(`Indicio guardado con éxito. Total: ${indicios.length + 1}`);

        } catch (err) {
            setError('Error al guardar el indicio: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setLoading(false);
        }
    };

    const handleSendToReview = async () => {
        if (indicios.length === 0) {
            alert('El expediente debe tener al menos un indicio para ser enviado a revisión.');
            return;
        }
        setLoading(true);
        try {
            await API.put(`/expedientes/${expedienteId}/revision`);
            alert(`Expediente #${expedienteId} enviado a revisión. El coordinador lo revisará.`);
            navigate('/dashboard'); 
        } catch (err) {
            setError('Error al enviar a revisión: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
                <FolderOpenIcon color="primary" sx={{ fontSize: 40 }} />
                <Typography variant="h4" fontWeight="bold">
                    {expedienteId ? `Editando Expediente #${expedienteId}` : 'Registro de Nuevo Expediente DICRI'}
                </Typography>
            </Box>
            
            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
            {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}

            {/* SECCIÓN 1: DATOS GENERALES */}
            <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
                    <DescriptionIcon color="action" />
                    <Typography variant="h6" fontWeight="medium">
                        Paso 1: Datos Generales del Caso
                    </Typography>
                </Box>
                <form onSubmit={handleSubmitExpediente}>
                    <TextField 
                        label="Datos Generales del Caso (Detalle, ubicación, fecha)"
                        multiline
                        rows={4}
                        fullWidth
                        value={datosGenerales} 
                        onChange={(e) => setDatosGenerales(e.target.value)} 
                        required 
                        disabled={loading || expedienteId !== null}
                    />
                    <Box sx={{ mt: 3, textAlign: 'right' }}>
                        <Button 
                            type="submit" 
                            variant="contained" 
                            color="primary"
                            size="large"
                            startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SaveIcon />}
                            disabled={loading || expedienteId !== null}
                        >
                            {expedienteId ? 'Expediente Creado (ID OK)' : 'Guardar Expediente Inicial'}
                        </Button>
                    </Box>
                </form>
            </Paper>

            {/* SECCIÓN 2: GESTIÓN DE INDICIOS */}
            <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1 }}>
                    <AddIcon color="secondary" />
                    <Typography variant="h6" fontWeight="medium">
                        Paso 2: Indicios Asociados
                    </Typography>
                </Box>
                
                {/* FORMULARIO DE INGRESO DEL INDICIO */}
                <Box component="div" sx={{ display: 'flex', gap: 2, mb: 2 }}>
                    {/* Campos requeridos */}
                    <TextField 
                        label="Descripción del Indicio" 
                        multiline
                        rows={2}
                        fullWidth
                        value={nuevoIndicio.descripcion} 
                        onChange={(e) => setNuevoIndicio({...nuevoIndicio, descripcion: e.target.value})}
                        disabled={loading || expedienteId === null}
                        required
                    />
                    <TextField 
                        label="Ubicación Específica" 
                        multiline
                        rows={2}
                        fullWidth
                        value={nuevoIndicio.ubicacion} 
                        onChange={(e) => setNuevoIndicio({...nuevoIndicio, ubicacion: e.target.value})}
                        disabled={loading || expedienteId === null}
                        required
                    />
                </Box>

                {/* NUEVOS CAMPOS: COLOR, TAMAÑO, PESO */}
                <Box component="div" sx={{ display: 'flex', gap: 2, mb: 4, alignItems: 'center' }}>
                    <TextField 
                        label="Color (Ej: Negro, Plateado)" 
                        fullWidth
                        value={nuevoIndicio.color} 
                        onChange={(e) => setNuevoIndicio({...nuevoIndicio, color: e.target.value})}
                        disabled={loading || expedienteId === null}
                    />
                    <TextField 
                        label="Tamaño (Ej: 15cm, 2x4mts)" 
                        fullWidth
                        value={nuevoIndicio.tamanio} 
                        onChange={(e) => setNuevoIndicio({...nuevoIndicio, tamanio: e.target.value})}
                        disabled={loading || expedienteId === null}
                    />
                    <TextField 
                        label="Peso (Ej: 0.5)" 
                        type="number"
                        fullWidth
                        value={nuevoIndicio.peso} 
                        onChange={(e) => setNuevoIndicio({...nuevoIndicio, peso: e.target.value})}
                        disabled={loading || expedienteId === null}
                    />
                    <Button 
                        onClick={handleAddIndicio}
                        variant="contained"
                        color="secondary"
                        size="large"
                        startIcon={<AddIcon />}
                        disabled={loading || expedienteId === null}
                        sx={{ minWidth: '200px', height: '56px' }}
                    >
                        Agregar Indicio
                    </Button>
                </Box>
                
                {/* TABLA DE INDICIOS REGISTRADOS */}
                <Typography variant="subtitle1" sx={{ mt: 3, mb: 1, fontWeight: 'bold' }}>
                    Indicios Guardados ({indicios.length})
                </Typography>
                <TableContainer component={Paper} elevation={1}>
                    <Table size="small">
                        <TableHead>
                            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                                <TableCell>#</TableCell>
                                <TableCell>Descripción</TableCell>
                                <TableCell>Ubicación</TableCell>
                                <TableCell>Color</TableCell>    {/* ⬅️ Columna separada para Color */}
                                <TableCell>Tamaño</TableCell>   {/* ⬅️ Columna separada para Tamaño */}
                                <TableCell>Peso (kg)</TableCell> {/* ⬅️ Columna nueva para Peso */}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {indicios.map((indicio, index) => (
                                <TableRow key={index} hover>
                                    <TableCell>{index + 1}</TableCell>
                                    <TableCell>{indicio.descripcion}</TableCell>
                                    <TableCell>{indicio.ubicacion}</TableCell>
                                    <TableCell>{indicio.color || 'N/A'}</TableCell>    {/* ⬅️ Muestra solo Color */}
                                    <TableCell>{indicio.tamanio || 'N/A'}</TableCell>   {/* ⬅️ Muestra solo Tamaño */}
                                    <TableCell>{indicio.peso || 'N/A'}</TableCell>      {/* ⬅️ Muestra solo Peso */}
                                </TableRow>
                            ))}
                            {indicios.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={6} align="center" sx={{ fontStyle: 'italic', color: 'gray' }}>
                                        No hay indicios guardados para este expediente.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>


            {/* SECCIÓN 3: ENVÍO A REVISIÓN */}
            <Box sx={{ mt: 5, textAlign: 'center' }}>
                <Button 
                    onClick={handleSendToReview} 
                    disabled={loading || expedienteId === null || indicios.length === 0} 
                    variant="contained" 
                    color="success"
                    size="large"
                    startIcon={<SendIcon />}
                >
                    Paso 3: Enviar a Revisión
                </Button>
                
                {expedienteId && indicios.length === 0 && (
                    <Alert severity="warning" sx={{ mt: 2 }} variant="outlined">
                        El expediente está creado, pero debe agregar al menos un indicio para enviarlo a revisión.
                    </Alert>
                )}
            </Box>
        </Container>
    );
};

export default ExpedienteFormPage;