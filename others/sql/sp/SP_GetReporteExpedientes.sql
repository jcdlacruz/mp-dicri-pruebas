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
        -- 🔥 Si @FechaInicio es NULL, no filtrar. Si no, comparar solo la parte de fecha
        (@FechaInicio IS NULL OR CAST(E.Fecha_Registro AS DATE) >= @FechaInicio)
        -- 🔥 Si @FechaFin es NULL, no filtrar. Si no, comparar solo la parte de fecha
        AND (@FechaFin IS NULL OR CAST(E.Fecha_Registro AS DATE) <= @FechaFin)
        -- Filtro por Estado
        AND (@Estado IS NULL OR @Estado = '' OR E.Estado = @Estado)
        -- Filtro por Usuario (Técnico con ID 2)
        AND (@IDUsuarioConsulta IS NULL OR E.ID_Tecnico_Registro = @IDUsuarioConsulta) 
    ORDER BY
        E.Fecha_Registro DESC;
END
GO