CREATE PROCEDURE SP_GetReporteExpedientes
    @FechaInicio DATETIME,
    @FechaFin DATETIME,
    @EstadoFiltro VARCHAR(50) = NULL -- NULL significa todos los estados
AS
BEGIN
    SET NOCOUNT ON;

    SELECT
        E.ID_Expediente,
        E.Datos_Generales,
        E.Fecha_Registro,
        E.Estado,
        U_Tecnico.Nombre AS Tecnico_Registro,
        COUNT(I.ID_Indicio) AS Total_Indicios,
        E.Justificacion_Rechazo
    FROM 
        Expediente E
    INNER JOIN 
        Usuario U_Tecnico ON E.ID_Tecnico_Registro = U_Tecnico.ID_Usuario
    LEFT JOIN
        Indicio I ON E.ID_Expediente = I.ID_Expediente -- LEFT JOIN para incluir expedientes sin indicios aún
    WHERE 
        E.Fecha_Registro >= @FechaInicio 
        AND E.Fecha_Registro <= @FechaFin
        AND (@EstadoFiltro IS NULL OR E.Estado = @EstadoFiltro)
    GROUP BY
        E.ID_Expediente, E.Datos_Generales, E.Fecha_Registro, E.Estado, U_Tecnico.Nombre, E.Justificacion_Rechazo
    ORDER BY 
        E.Fecha_Registro DESC;
END
GO