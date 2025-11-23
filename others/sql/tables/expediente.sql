-- 2. Tabla de Expedientes
CREATE TABLE Expediente (
    ID_Expediente INT IDENTITY(1,1) PRIMARY KEY,
    Datos_Generales NVARCHAR(MAX) NOT NULL,
    Fecha_Registro DATETIME DEFAULT GETDATE(),
    ID_Tecnico_Registro INT FOREIGN KEY REFERENCES Usuario(ID_Usuario),
    Estado VARCHAR(50) CHECK (Estado IN ('REGISTRADO', 'REVISION', 'APROBADO', 'RECHAZADO')) NOT NULL,
    Fecha_Actualizacion DATETIME DEFAULT GETDATE(),
    Justificacion_Rechazo NVARCHAR(MAX) NULL
);
GO