-- =======================================================
-- SP_GetExpedienteById
-- Propósito: Obtener un expediente específico con sus indicios
-- Usado por: RevisionPage y ExpedienteFormPage
-- =======================================================
CREATE PROCEDURE SP_GetExpedienteById
    @IDExpediente INT
AS
BEGIN
    SET NOCOUNT ON;

    -- Datos del expediente
    SELECT
        E.ID_Expediente,
        E.Datos_Generales,
        CONVERT(VARCHAR, E.Fecha_Registro, 23) AS Fecha_Registro,
        E.Estado,
        E.Justificacion_Rechazo,
        E.ID_Tecnico_Registro,
        U.Nombre AS Tecnico_Registro,
        U.Email AS Email_Tecnico
    FROM 
        Expediente E
    INNER JOIN 
        Usuario U ON E.ID_Tecnico_Registro = U.ID_Usuario
    WHERE 
        E.ID_Expediente = @IDExpediente;

    -- Indicios asociados al expediente
    SELECT
        I.ID_Indicio,
        I.Descripcion,
        I.Ubicacion,
        I.Color,
        I.Tamanio,
        I.Peso,
        CONVERT(VARCHAR, I.Fecha_Registro, 23) AS Fecha_Registro,
        U.Nombre AS Tecnico_Registro
    FROM 
        Indicio I
    INNER JOIN
        Usuario U ON I.ID_Tecnico_Registro = U.ID_Usuario
    WHERE 
        I.ID_Expediente = @IDExpediente
    ORDER BY 
        I.Fecha_Registro DESC;
END
GO