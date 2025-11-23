-- Verificar si la tabla de usuarios está vacía (opcional)
IF (SELECT COUNT(*) FROM Usuario) = 0
BEGIN
    -- =======================================================
    -- USUARIO 1: COORDINADOR (ROL: Coordinador)
    -- Email: coord@mp.gt | Pass: 123456
    -- =======================================================
    INSERT INTO Usuario (
        Nombre,
        Email,
        ContrasenaHash,
        Rol,
        Activo
    )
    VALUES (
        'Jefe de Coordinacion DICRI',
        'coord@mp.gt',
        '$2b$10$w85o341R78Y/G3oK2f3l9O.g1mHqQc.Y2e4bT6v8M4a3A5i1o0l0u', -- Hash de '123456'
        'Coordinador',
        1
    );

    -- =======================================================
    -- USUARIO 2: TECNICO (ROL: Tecnico)
    -- Email: tecnico@mp.gt | Pass: 123456
    -- =======================================================
    INSERT INTO Usuario (
        Nombre,
        Email,
        ContrasenaHash,
        Rol,
        Activo
    )
    VALUES (
        'Tecnico de Campo 001',
        'tecnico@mp.gt',
        '$2b$10$w85o341R78Y/G3oK2f3l9O.g1mHqQc.Y2e4bT6v8M4a3A5i1o0l0u', -- Hash de '123456'
        'Tecnico',
        1
    );

    PRINT 'Datos iniciales de usuarios insertados correctamente.';
END
ELSE
BEGIN
    PRINT 'La tabla Usuario ya contiene datos. No se insertaron registros.';
END