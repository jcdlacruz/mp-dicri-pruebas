-- =======================================================
-- SP_EnviarARevision
-- Propósito: Cambia el estado del expediente a 'REVISION' para que el coordinador lo vea.
-- =======================================================
CREATE PROCEDURE SP_EnviarARevision
    @IDExpediente INT
AS
BEGIN
    SET NOCOUNT ON;

    -- Solo permitimos el cambio si el estado actual es REGISTRADO o RECHAZADO
    UPDATE Expediente
    SET 
        Estado = 'REVISION'
    WHERE 
        ID_Expediente = @IDExpediente
        AND Estado IN ('REGISTRADO', 'RECHAZADO');
        
    -- Opcional: Podrías añadir un RAISERROR aquí si no se actualiza ninguna fila.
END
GO