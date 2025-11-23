-- 3. Tabla de Indicios
CREATE TABLE Indicio (
    ID_Indicio INT IDENTITY(1,1) PRIMARY KEY,
    ID_Expediente INT FOREIGN KEY REFERENCES Expediente(ID_Expediente),
    Descripcion NVARCHAR(MAX) NOT NULL,
    Color VARCHAR(50),
    Tamanio VARCHAR(50),
    Peso DECIMAL(10, 2),
    Ubicacion NVARCHAR(255),
    ID_Tecnico_Registro INT FOREIGN KEY REFERENCES Usuario(ID_Usuario),
    Fecha_Registro DATETIME DEFAULT GETDATE()
);
GO