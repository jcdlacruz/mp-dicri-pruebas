CREATE PROCEDURE SP_InsertarExpediente
    @Datos_Generales NVARCHAR(MAX),
    @ID_Tecnico_Registro INT
AS
BEGIN
    -- Insertar el expediente en estado inicial 'REGISTRADO'
    INSERT INTO Expediente (Datos_Generales, ID_Tecnico_Registro, Estado)
    VALUES (@Datos_Generales, @ID_Tecnico_Registro, 'REGISTRADO');

    -- Devolver el ID del nuevo expediente
    SELECT SCOPE_IDENTITY() AS NuevoID;
END;