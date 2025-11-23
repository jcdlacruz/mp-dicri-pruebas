-- 1. Tabla de Usuarios
CREATE TABLE Usuario (
    ID_Usuario INT IDENTITY(1,1) PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Rol VARCHAR(50) CHECK (Rol IN ('Tecnico', 'Coordinador')) NOT NULL,
    ContrasenaHash VARCHAR(255) NOT NULL,
    Activo BIT DEFAULT 1
);
GO