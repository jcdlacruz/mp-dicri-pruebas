-- =======================================================
-- SP_GetReporteExpedientes
-- Propósito: Generar reportes filtrables por fecha y estado.
-- Utilizado por: Dashboard (filtrando por REVISION) y ReportesPage.
-- =======================================================
CREATE PROCEDURE SP_GetReporteExpedientes
    @FechaInicio DATE = NULL,
    @FechaFin DATE = NULL,
    @Estado VARCHAR(50) = NULL,
    @IDUsuarioConsulta INT = NULL 
AS
BEGIN
    SET NOCOUNT ON;

    -- 🔑 CORRECCIÓN DEL RANGO DE FECHAS POR DEFECTO
    -- Usar una fecha muy antigua si @FechaInicio es NULL
    IF @FechaInicio IS NULL
        SET @FechaInicio = '2000-01-01'; 
    
    -- Usar una fecha futura si @FechaFin es NULL
    IF @FechaFin IS NULL
        SET @FechaFin = DATEADD(year, 10, GETDATE()); 

    -- Resto del SP (Lógica de SELECT y WHERE)
    SELECT
        E.ID_Expediente,
        E.Datos_Generales,
        CONVERT(VARCHAR, E.Fecha_Registro, 23) AS Fecha_Registro, 
        E.Estado,
        E.Justificacion_Rechazo, 
        U.Nombre AS Tecnico_Registro, 
        (SELECT COUNT(ID_Indicio) FROM Indicio I WHERE I.ID_Expediente = E.ID_Expediente) AS Total_Indicios 
    FROM 
        Expediente E
    INNER JOIN 
        Usuario U ON E.ID_Tecnico_Registro = U.ID_Usuario
    WHERE
        -- 🔑 LA FECHA DE REGISTRO DEBE ESTAR DENTRO DEL RANGO
        E.Fecha_Registro >= @FechaInicio
        AND E.Fecha_Registro <= @FechaFin
        -- Filtro por Estado (robusto a NULL o '')
        AND (@Estado IS NULL OR @Estado = '' OR E.Estado = @Estado)
        -- Filtro por Usuario
        AND (@IDUsuarioConsulta IS NULL OR E.ID_Tecnico_Registro = @IDUsuarioConsulta) 
    ORDER BY
        E.Fecha_Registro DESC;
END
GO