// frontend/dicri-frontend/src/pages/ReportesPage.jsx
import React, { useState } from 'react';
import API from '../services/api';
import { 
    Container, 
    Typography, 
    Button, 
    Grid, 
    TextField, 
    CircularProgress, 
    Alert, 
    Box,
    Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Select, MenuItem, InputLabel, FormControl
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const ReportesPage = () => {
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filtros, setFiltros] = useState({
        fechaInicio: new Date().toISOString().split('T')[0],
        fechaFin: new Date().toISOString().split('T')[0],
        estado: '', // Vacío para todos
    });

    const handleFiltroChange = (e) => {
        setFiltros({ ...filtros, [e.target.name]: e.target.value });
    };

    const handleGenerateReport = async () => {
        if (!filtros.fechaInicio || !filtros.fechaFin) {
            alert('Las fechas de inicio y fin son obligatorias.');
            return;
        }
        setLoading(true);
        setError(null);

        try {
            const response = await API.get('/expedientes/reporte', {
                params: filtros // { fechaInicio, fechaFin, estado }
            });
            setReportData(response.data);
        } catch (err) {
            setError('Error al generar el reporte: ' + (err.response?.data?.mensaje || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
                📊 Generador de Reportes y Estadísticas
            </Typography>

            <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
                <Grid container spacing={2} alignItems="flex-end">
                    <Grid item xs={12} sm={4} md={3}>
                        <TextField
                            label="Fecha Inicio"
                            type="date"
                            name="fechaInicio"
                            fullWidth
                            value={filtros.fechaInicio}
                            onChange={handleFiltroChange}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={4} md={3}>
                        <TextField
                            label="Fecha Fin"
                            type="date"
                            name="fechaFin"
                            fullWidth
                            value={filtros.fechaFin}
                            onChange={handleFiltroChange}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={4} md={3}>
                        <FormControl fullWidth>
                            <InputLabel id="estado-label">Estado</InputLabel>
                            <Select
                                labelId="estado-label"
                                name="estado"
                                value={filtros.estado}
                                label="Estado"
                                onChange={handleFiltroChange}
                            >
                                <MenuItem value={''}>Todos los Estados</MenuItem>
                                <MenuItem value={'REGISTRADO'}>REGISTRADO</MenuItem>
                                <MenuItem value={'REVISION'}>REVISIÓN</MenuItem>
                                <MenuItem value={'APROBADO'}>APROBADO</MenuItem>
                                <MenuItem value={'RECHAZADO'}>RECHAZADO</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Button 
                            variant="contained" 
                            color="primary" 
                            startIcon={<SearchIcon />} 
                            onClick={handleGenerateReport}
                            disabled={loading}
                            fullWidth
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : 'Generar Reporte'}
                        </Button>
                    </Grid>
                </Grid>
            </Paper>

            {/* Visualización de Resultados */}
            {error && <Alert severity="error">{error}</Alert>}
            
            <Typography variant="h6" sx={{ mb: 2 }}>
                Resultados del Reporte ({reportData.length} Expedientes)
            </Typography>

            <TableContainer component={Paper}>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>ID</TableCell>
                            <TableCell>Técnico</TableCell>
                            <TableCell>Fecha</TableCell>
                            <TableCell>Estado</TableCell>
                            <TableCell>Indicios</TableCell>
                            <TableCell>Justificación Rechazo</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {reportData.map((exp) => (
                            <TableRow key={exp.ID_Expediente}>
                                <TableCell>{exp.ID_Expediente}</TableCell>
                                <TableCell>{exp.Tecnico_Registro}</TableCell>
                                <TableCell>{new Date(exp.Fecha_Registro).toLocaleDateString()}</TableCell>
                                <TableCell>{exp.Estado}</TableCell>
                                <TableCell>{exp.Total_Indicios}</TableCell>
                                <TableCell>{exp.Justificacion_Rechazo || 'N/A'}</TableCell>
                            </TableRow>
                        ))}
                        {reportData.length === 0 && !loading && (
                             <TableRow><TableCell colSpan={6} align="center">No se encontraron expedientes con los filtros seleccionados.</TableCell></TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Container>
    );
};

export default ReportesPage;