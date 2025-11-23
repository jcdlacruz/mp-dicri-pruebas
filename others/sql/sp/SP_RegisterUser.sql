-- Procedimiento Almacenado para Registrar un Nuevo Usuario
CREATE PROCEDURE SP_RegisterUser
    @Nombre VARCHAR(100),
    @Email VARCHAR(100),
    @ContrasenaHash VARCHAR(255),
    @Rol VARCHAR(50)
AS
BEGIN
    SET NOCOUNT ON;

    -- Validación: Verificar si el correo ya existe
    IF EXISTS (SELECT 1 FROM Usuario WHERE Email = @Email)
    BEGIN
        -- Usamos RAISERROR para que el Backend pueda capturar el error
        RAISERROR('El correo electrónico ya se encuentra registrado.', 16, 1);
        RETURN;
    END

    -- Inserción del nuevo usuario
    INSERT INTO Usuario (Nombre, Email, ContrasenaHash, Rol)
    VALUES (@Nombre, @Email, @ContrasenaHash, @Rol);

    -- Devolver el ID del usuario recién insertado (necesario para generar el JWT)
    SELECT SCOPE_IDENTITY() AS NuevoID_Usuario;
END
GO