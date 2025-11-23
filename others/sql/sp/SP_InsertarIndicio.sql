-- =======================================================
-- SP_InsertarIndicio
-- Propósito: Inserta un nuevo indicio y actualiza el estado del expediente si fue RECHAZADO.
-- Parámetros: 
--   @IDExpediente (INT): ID del expediente padre.
--   @Descripcion (NVARCHAR(MAX)): Descripción del indicio.
--   @Ubicacion (NVARCHAR(255)): Ubicación específica.
--   @IDTecnicoRegistro (INT): ID del usuario técnico que registra.
-- (Otros campos como Color, Tamanio, Peso son opcionales y pueden ser NULL)
-- =======================================================
CREATE PROCEDURE SP_InsertarIndicio
    @IDExpediente INT,
    @Descripcion NVARCHAR(MAX),
    @Ubicacion NVARCHAR(255),
    @IDTecnicoRegistro INT,
    -- Campos Opcionales (para asegurar compatibilidad con el modelo de DB completo)
    @Color VARCHAR(50) = NULL,
    @Tamanio VARCHAR(50) = NULL,
    @Peso DECIMAL(10, 2) = NULL 
AS
BEGIN
    SET NOCOUNT ON;

    -- 1. Insertar el nuevo Indicio
    INSERT INTO Indicio (
        ID_Expediente,
        Descripcion,
        Ubicacion,
        ID_Tecnico_Registro,
        Fecha_Registro,
        Color, 
        Tamanio, 
        Peso
    )
    VALUES (
        @IDExpediente,
        @Descripcion,
        @Ubicacion,
        @IDTecnicoRegistro,
        GETDATE(),
        @Color, 
        @Tamanio, 
        @Peso
    );

    -- 2. Lógica de Negocio: Si el Expediente estaba RECHAZADO, 
    -- debe revertirse a REGISTRADO para permitir la corrección.
    UPDATE Expediente
    SET 
        Estado = 'REGISTRADO',
        Justificacion_Rechazo = NULL -- Limpiamos la justificación
    WHERE 
        ID_Expediente = @IDExpediente
        AND Estado = 'RECHAZADO';

END
GO