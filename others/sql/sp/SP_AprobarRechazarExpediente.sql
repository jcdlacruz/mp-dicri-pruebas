CREATE PROCEDURE SP_AprobarRechazarExpediente
    @ID_Expediente INT,
    @NuevoEstado VARCHAR(50), -- 'APROBADO' o 'RECHAZADO'
    @Justificacion_Rechazo NVARCHAR(MAX) = NULL -- Solo requerido si es 'RECHAZADO'
AS
BEGIN
    SET NOCOUNT ON;

    -- 1. Validación de estado (solo si está en REVISION)
    IF (SELECT Estado FROM Expediente WHERE ID_Expediente = @ID_Expediente) <> 'REVISION'
    BEGIN
        -- Error: Solo se puede aprobar/rechazar si está en revisión
        RAISERROR('El expediente no está en estado de REVISION.', 16, 1);
        RETURN;
    END

    -- 2. Validación de justificación si es RECHAZADO
    IF @NuevoEstado = 'RECHAZADO' AND (@Justificacion_Rechazo IS NULL OR @Justificacion_Rechazo = '')
    BEGIN
        -- Error: La justificación es obligatoria para el rechazo [cite: 18]
        RAISERROR('Se requiere una justificación para el rechazo del expediente.', 16, 1);
        RETURN;
    END

    -- 3. Actualización
    UPDATE Expediente
    SET
        Estado = @NuevoEstado,
        Justificacion_Rechazo = CASE WHEN @NuevoEstado = 'RECHAZADO' THEN @Justificacion_Rechazo ELSE NULL END,
        Fecha_Actualizacion = GETDATE()
    WHERE ID_Expediente = @ID_Expediente;
    
    SELECT 'OK' AS Resultado;
END
GO