// backend/src/routes/expedienteRoutes.js
const express = require('express');
const router = express.Router();
const { protect, isCoordinador } = require('../middleware/auth');
const { 
    crearExpediente, 
    registrarIndicio, 
    enviarARevision,
    aprobarRechazarExpediente,
    getReporte,
    getExpedienteById  // 🔥 NUEVO: Importar el método
} = require('../controllers/expedienteController');

// Todas las rutas a partir de aquí requieren token de autenticación
router.use(protect); 

// ⚠️ IMPORTANTE: Las rutas específicas DEBEN ir ANTES de las rutas con parámetros dinámicos

// Rutas de Reportes (debe ir ANTES de /:id)
router.get('/reporte', getReporte); // Obtiene reportes filtrados

// Rutas de Técnico (y Coordinador, si necesita registrar)
router.post('/', crearExpediente); // Crea un nuevo expediente
router.post('/:expedienteId/indicios', registrarIndicio); // Añade indicios a un expediente existente
router.put('/:expedienteId/revision', enviarARevision); // El técnico envía a revisión

// Rutas de Coordinador
router.put('/revisar/:expedienteId', isCoordinador, aprobarRechazarExpediente); // Aprueba o Rechaza

// 🔥 NUEVO: Obtener un expediente por ID (debe ir AL FINAL para evitar conflictos)
router.get('/:id', getExpedienteById); // Obtiene un expediente específico con sus indicios

module.exports = router;