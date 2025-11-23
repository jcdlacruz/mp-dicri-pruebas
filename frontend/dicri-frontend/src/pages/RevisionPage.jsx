// frontend/dicri-frontend/src/pages/RevisionPage.jsx (Fragmento clave)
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
    Alert
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

// ... (Resto del código del componente, incluyendo useEffect y handleDecision)

const RevisionPage = () => {
    // ... (Hooks, Estados, useEffect y handleDecision definidos previamente)

    if (loading) return <Container><CircularProgress /></Container>;
    if (error) return <Container><Alert severity="error">{error}</Alert></Container>;
    if (!expediente) return <Container><Alert severity="info">Expediente no encontrado.</Alert></Container>;

    return (
        <Container component="main" maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" component="h2" gutterBottom>
                Revisión de Expediente #{expediente.ID_Expediente}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
                Registrado por: **{expediente.Tecnico_Registro || 'N/A'}**
            </Typography>

            <Grid container spacing={3}>
                {/* Columna Izquierda: Datos y Decisión */}
                <Grid item xs={12} md={5}>
                    <Paper elevation={3} sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Datos Generales y Decisión
                        </Typography>
                        <TextField
                            label="Datos Generales del Caso"
                            multiline
                            rows={4}
                            fullWidth
                            value={expediente.Datos_Generales}
                            InputProps={{ readOnly: true }}
                            sx={{ mb: 3 }}
                        />

                        {/* Panel de Decisión */}
                        <Typography variant="h6" sx={{ mt: 2 }}>Decisión</Typography>
                        <TextField
                            label="Justificación de Rechazo (Obligatoria)"
                            multiline
                            rows={3}
                            fullWidth
                            value={justificacion}
                            onChange={(e) => setJustificacion(e.target.value)}
                            sx={{ my: 2 }}
                        />
                        <Button
                            variant="contained"
                            color="success"
                            startIcon={<CheckIcon />}
                            onClick={() => handleDecision('APROBADO')}
                            disabled={loading}
                            sx={{ mr: 1 }}
                        >
                            Aprobar
                        </Button>
                        <Button
                            variant="contained"
                            color="error"
                            startIcon={<CloseIcon />}
                            onClick={() => handleDecision('RECHAZADO')}
                            disabled={loading}
                        >
                            Rechazar
                        </Button>
                    </Paper>
                </Grid>

                {/* Columna Derecha: Detalle de Indicios */}
                <Grid item xs={12} md={7}>
                    <Paper elevation={3} sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Detalle de Indicios
                        </Typography>
                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow>
                                        <TableCell>#</TableCell>
                                        <TableCell>Descripción</TableCell>
                                        <TableCell>Ubicación</TableCell>
                                        <TableCell>Peso</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {/* Mapear sobre expediente.Indicios (asumimos que existe) */}
                                    {expediente.Indicios?.map((indicio, index) => (
                                        <TableRow key={indicio.ID_Indicio}>
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{indicio.Descripcion}</TableCell>
                                            <TableCell>{indicio.Ubicacion}</TableCell>
                                            <TableCell>{indicio.Peso || 'N/A'}</TableCell>
                                        </TableRow>
                                    ))}
                                    {expediente.Indicios?.length === 0 && (
                                        <TableRow><TableCell colSpan={4}>No hay indicios registrados.</TableCell></TableRow>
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