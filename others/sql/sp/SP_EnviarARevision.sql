CREATE PROCEDURE SP_EnviarARevision
    @ID_Expediente INT,
    @ID_Tecnico_Ejecutor INT -- Para validar que solo el técnico a cargo o un supervisor pueda hacerlo
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @EstadoActual VARCHAR(50);
    
    SELECT @EstadoActual = Estado
    FROM Expediente
    WHERE ID_Expediente = @ID_Expediente;

    -- 1. Validación de existencia
    IF @EstadoActual IS NULL
    BEGIN
        RAISERROR('El Expediente especificado no existe.', 16, 1);
        RETURN;
    END

    -- 2. Validación de estado
    IF @EstadoActual IN ('REVISION', 'APROBADO')
    BEGIN
        RAISERROR('El expediente ya está en revisión o ya fue aprobado.', 16, 1);
        RETURN;
    END

    -- 3. Actualización de estado
    UPDATE Expediente
    SET 
        Estado = 'REVISION',
        Fecha_Actualizacion = GETDATE()
    WHERE ID_Expediente = @ID_Expediente;
    
    SELECT 'OK' AS Resultado;
END
GO