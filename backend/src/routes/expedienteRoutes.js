// backend/src/routes/expedienteRoutes.js
const express = require('express');
const router = express.Router();
const { protect, isCoordinador } = require('../middleware/auth');
const { 
    crearExpediente, 
    registrarIndicio, 
    enviarARevision,
    aprobarRechazarExpediente,
    getReporte 
} = require('../controllers/expedienteController');

// Todas las rutas a partir de aquí requieren token de autenticación
router.use(protect); 

// Rutas de Técnico (y Coordinador, si necesita registrar)
router.post('/', crearExpediente); // Crea un nuevo expediente
router.post('/:expedienteId/indicios', registrarIndicio); // Añade indicios a un expediente existente
router.put('/:expedienteId/revision', enviarARevision); // El técnico envía a revisión

// Rutas de Coordinador
router.put('/revisar/:expedienteId', isCoordinador, aprobarRechazarExpediente); // Aprueba o Rechaza

// Rutas de Reportes (Consulta para Coordinador o ambos, dependiendo del criterio)
router.get('/reporte', getReporte); // Obtiene reportes filtrados

module.exports = router;