// backend/src/utils/query.js
const sql = require('mssql');
const config = require('../config/db');

/**
 * Ejecuta un procedimiento almacenado en SQL Server.
 * @param {string} spName - Nombre del Procedimiento Almacenado.
 * @param {Object} params - Objeto de parámetros { NombreParam: { type: sql.DataType, value: valor } }.
 * @returns {Promise<Array>} El recordset resultante.
 */
async function executeSP(spName, params = {}) {
    try {
        await sql.connect(config);
        const request = new sql.Request();

        // Agrega los parámetros al request
        for (const key in params) {
            request.input(key, params[key].type, params[key].value);
        }

        const result = await request.execute(spName);
        return result.recordset;
    } catch (err) {
        console.error(`Error al ejecutar SP ${spName}:`, err.message);
        // Lanza un error para ser manejado por el controlador
        throw new Error(err.message || 'Error en la base de datos.');
    } finally {
        // sql.close(); // Considerar cerrar la conexión si no se usa pool
    }
}

module.exports = { executeSP, sql }; // Exportar 'sql' para acceder a los tipos de datos