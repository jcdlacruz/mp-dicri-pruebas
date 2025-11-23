-- =======================================================
-- SP_InsertarExpediente
-- Propósito: Crea un nuevo registro de Expediente en estado inicial 'REGISTRADO'.
-- Retorna: El ID del nuevo expediente.
-- =======================================================
CREATE PROCEDURE SP_InsertarExpediente
    @DatosGenerales NVARCHAR(MAX),
    @IDTecnicoRegistro INT
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @NuevoID INT;

    -- 1. Insertar el Expediente
    INSERT INTO Expediente (
        Datos_Generales,
        ID_Tecnico_Registro,
        Fecha_Registro,
        Estado,
        Justificacion_Rechazo -- Debe ser NULL
    )
    VALUES (
        @DatosGenerales,
        @IDTecnicoRegistro,
        GETDATE(),          -- Fecha de registro actual
        'REGISTRADO',       -- Estado inicial
        NULL
    );

    -- 2. Obtener el ID que se acaba de generar
    SET @NuevoID = SCOPE_IDENTITY();

    -- 3. Devolver el ID al Backend
    SELECT 
        @NuevoID AS NuevoID_Expediente;
END
GO