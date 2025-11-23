-- Procedimiento Almacenado para Obtener la información de un usuario por su Email
CREATE PROCEDURE SP_GetUserByEmail
    @Email VARCHAR(100)
AS
BEGIN
    SET NOCOUNT ON;

    -- Selecciona solo los campos necesarios para la autenticación
    SELECT
        ID_Usuario,
        Nombre,
        Email,
        ContrasenaHash, -- NECESARIO para que bcrypt compare en el Backend
        Rol
    FROM 
        Usuario
    WHERE 
        Email = @Email
        AND Activo = 1; -- Solo usuarios activos
END
GO