CREATE PROCEDURE SP_InsertarIndicio
    @ID_Expediente INT,
    @Descripcion NVARCHAR(MAX),
    @Color VARCHAR(50) = NULL,
    @Tamanio VARCHAR(50) = NULL,
    @Peso DECIMAL(10, 2) = NULL,
    @Ubicacion NVARCHAR(255),
    @ID_Tecnico_Registro INT
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @EstadoExpediente VARCHAR(50);

    -- 1. Verificar el estado del expediente
    SELECT @EstadoExpediente = Estado
    FROM Expediente
    WHERE ID_Expediente = @ID_Expediente;

    -- 2. Validación de existencia y estado
    IF @EstadoExpediente IS NULL
    BEGIN
        RAISERROR('El Expediente especificado no existe.', 16, 1);
        RETURN;
    END

    IF @EstadoExpediente IN ('APROBADO')
    BEGIN
        RAISERROR('No se pueden registrar indicios en un expediente APROBADO.', 16, 1);
        RETURN;
    END

    -- 3. Inserción del nuevo indicio
    INSERT INTO Indicio (
        ID_Expediente, Descripcion, Color, Tamanio, Peso, Ubicacion, ID_Tecnico_Registro
    )
    VALUES (
        @ID_Expediente, @Descripcion, @Color, @Tamanio, @Peso, @Ubicacion, @ID_Tecnico_Registro
    );
    
    -- 4. Actualizar el estado del expediente a 'REGISTRADO' si estaba 'RECHAZADO' 
    -- (para permitir al técnico corregir y volver a subir)
    IF @EstadoExpediente = 'RECHAZADO'
    BEGIN
        UPDATE Expediente
        SET Estado = 'REGISTRADO', 
            Fecha_Actualizacion = GETDATE(),
            Justificacion_Rechazo = NULL -- Limpiar la justificación de rechazo al modificar
        WHERE ID_Expediente = @ID_Expediente;
    END

    SELECT SCOPE_IDENTITY() AS NuevoID_Indicio;
END
GO