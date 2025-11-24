// backend/src/controllers/expedienteController.js
const { executeSP, sql } = require('../utils/query');

// =======================================================
// 1. ENDPOINT: POST /api/expedientes
// Crea un nuevo expediente (Rol: Técnico)
// =======================================================
const crearExpediente = async (req, res) => {
    // El ID_Usuario viene del middleware de autenticación (req.usuario)
    const { ID_Usuario } = req.usuario; 
    const { datos_generales } = req.body;

    try {
        const params = {
            DatosGenerales: { type: sql.NVarChar(sql.MAX), value: datos_generales },
            IDTecnicoRegistro: { type: sql.Int, value: ID_Usuario }
        };
        
        // Asume que SP_InsertarExpediente devuelve el ID_Expediente
        const result = await executeSP('SP_InsertarExpediente', params);
        
        res.status(201).json({ 
            mensaje: 'Expediente registrado con éxito.',
            id: result[0].NuevoID_Expediente // Asumiendo que el SP devuelve este campo
        });

    } catch (error) {
        console.error("Error al crear expediente:", error.message);
        res.status(500).json({ mensaje: 'Error interno al crear expediente.', error: error.message });
    }
};

// =======================================================
// 2. ENDPOINT: POST /api/expedientes/:expedienteId/indicios
// Registra un nuevo indicio (Rol: Técnico)
// =======================================================
const registrarIndicio = async (req, res) => {
    const { expedienteId } = req.params;
    // EXTRAER TODOS LOS CAMPOS DEL BODY
    const { descripcion, color, tamanio, peso, ubicacion } = req.body; 
    const { ID_Usuario } = req.usuario;

    try {
        const params = {
            IDExpediente: { type: sql.Int, value: expedienteId },
            Descripcion: { type: sql.NVarChar(sql.MAX), value: descripcion },
            Ubicacion: { type: sql.NVarChar(255), value: ubicacion },
            IDTecnicoRegistro: { type: sql.Int, value: ID_Usuario },
            
            // PASAR LOS VALORES NUEVOS (usando '|| null' si están vacíos en el formulario)
            Color: { type: sql.VarChar(50), value: color || null }, 
            Tamanio: { type: sql.VarChar(50), value: tamanio || null },
            // Convertir Peso a Float para la DB (el || null maneja el valor vacío)
            Peso: { type: sql.Decimal(10, 2), value: parseFloat(peso) || null } 
        };

        await executeSP('SP_InsertarIndicio', params);
        
        res.status(200).json({ mensaje: 'Indicio registrado y expediente actualizado.' });

    } catch (error) {
        // ...
    }
}

// =======================================================
// 3. ENDPOINT: PUT /api/expedientes/:expedienteId/revision
// Envía el expediente a revisión (Rol: Técnico)
// =======================================================
const enviarARevision = async (req, res) => {
    const { expedienteId } = req.params;

    try {
        const params = { IDExpediente: { type: sql.Int, value: expedienteId } };
        
        // Este SP cambia el estado a 'REVISION'
        await executeSP('SP_EnviarARevision', params); 
        
        res.status(200).json({ mensaje: 'Expediente enviado a revisión.' });

    } catch (error) {
        console.error("Error al enviar a revisión:", error.message);
        res.status(500).json({ mensaje: 'Error interno al enviar a revisión.', error: error.message });
    }
};

// =======================================================
// 4. ENDPOINT: PUT /api/expedientes/revisar/:expedienteId
// Aprueba o rechaza el expediente (Rol: Coordinador)
// =======================================================
const aprobarRechazarExpediente = async (req, res) => {
    const { expedienteId } = req.params;
    const { nuevoEstado, justificacion_rechazo } = req.body; // nuevoEstado debe ser 'APROBADO' o 'RECHAZADO'

    if (nuevoEstado !== 'APROBADO' && nuevoEstado !== 'RECHAZADO') {
        return res.status(400).json({ mensaje: 'Estado inválido. Use APROBADO o RECHAZADO.' });
    }
    
    // Si rechaza, la justificación debe ser un valor no nulo
    if (nuevoEstado === 'RECHAZADO' && !justificacion_rechazo) {
        return res.status(400).json({ mensaje: 'La justificación es obligatoria para rechazar el expediente.' });
    }

    try {
        const params = {
            IDExpediente: { type: sql.Int, value: expedienteId },
            NuevoEstado: { type: sql.VarChar(50), value: nuevoEstado },
            JustificacionRechazo: { type: sql.NVarChar(sql.MAX), value: justificacion_rechazo || null }
        };
        
        // Este SP actualiza el estado y guarda la justificación si es rechazo
        await executeSP('SP_AprobarRechazarExpediente', params); 
        
        res.status(200).json({ mensaje: `Expediente marcado como ${nuevoEstado}.` });

    } catch (error) {
        console.error("Error al aprobar/rechazar:", error.message);
        res.status(500).json({ mensaje: 'Error interno al procesar la decisión.', error: error.message });
    }
};

// =======================================================
// 5. ENDPOINT: GET /api/expedientes/reporte
// Genera reportes filtrados (Rol: Coordinador o Técnico)
// =======================================================
// =======================================================
// 5. ENDPOINT: GET /api/expedientes/reporte
// Genera reportes filtrados (Rol: Coordinador o Técnico)
// =======================================================
    const getReporte = async (req, res) => {
    const { fechaInicio, fechaFin, estado } = req.query; 
    
    const { ID_Usuario, Rol } = req.usuario; 
    const idUsuarioConsulta = (Rol === 'Tecnico' || Rol === 'Administrador') ? ID_Usuario : null;

    try {
        const params = {
            FechaInicio: { 
                type: sql.Date, 
                value: (fechaInicio && fechaInicio.trim() !== '') ? new Date(fechaInicio) : null 
            },
            FechaFin: { 
                type: sql.Date, 
                value: (fechaFin && fechaFin.trim() !== '') ? new Date(fechaFin) : null 
            },
            Estado: { 
                type: sql.VarChar(50), 
                value: (estado && estado.trim() !== '') ? estado : null 
            },
            IDUsuarioConsulta: { type: sql.Int, value: idUsuarioConsulta } 
        };
        
        console.log('📊 Ejecutando SP_GetReporteExpedientes con params:', {
            FechaInicio: params.FechaInicio.value,
            FechaFin: params.FechaFin.value,
            Estado: params.Estado.value,
            IDUsuarioConsulta: params.IDUsuarioConsulta.value
        });
        
        const reportes = await executeSP('SP_GetReporteExpedientes', params); 
                
        console.log(`✅ Expedientes encontrados: ${reportes[0]?.length || 0}`);
        
        res.status(200).json(reportes || []); 

    } catch (error) {
        console.error("❌ Error FATAL al generar reporte:", error.message);
        console.error("Stack:", error.stack);
        res.status(500).json({ 
            mensaje: 'Error al generar reporte', 
            error: error.message 
        }); 
    }
};

// Al final del archivo, ANTES del module.exports
const getExpedienteById = async (req, res) => {
    const { id } = req.params;
    const { ID_Usuario, Rol } = req.usuario;

    try {
        const params = {
            IDExpediente: { type: sql.Int, value: parseInt(id) }
        };

        console.log(`🔍 Consultando expediente ID: ${id}`);

        const result = await executeSP('SP_GetExpedienteById', params);

        if (!result || result.length === 0 || !result[0] || result[0].length === 0) {
            return res.status(404).json({ mensaje: 'Expediente no encontrado.' });
        }

        const expediente = result[0][0]; // Primer resultado (datos del expediente)
        const indicios = result[1] || []; // Segundo resultado (indicios)

        // Verificar permisos: Técnico solo puede ver sus propios expedientes
        if (Rol === 'Tecnico' && expediente.ID_Tecnico_Registro !== ID_Usuario) {
            return res.status(403).json({ 
                mensaje: 'No tiene permisos para ver este expediente.' 
            });
        }

        // Combinar datos
        const expedienteCompleto = {
            ...expediente,
            Indicios: indicios
        };

        console.log(`✅ Expediente encontrado con ${indicios.length} indicios`);

        res.status(200).json(expedienteCompleto);

    } catch (error) {
        console.error("❌ Error al obtener expediente:", error.message);
        res.status(500).json({ 
            mensaje: 'Error al obtener el expediente.', 
            error: error.message 
        });
    }
};

// Actualiza el module.exports
module.exports = {
    crearExpediente,
    registrarIndicio,
    enviarARevision,
    aprobarRechazarExpediente,
    getReporte,
    getExpedienteById  // 🔥 AGREGAR
};