-- Demostración aislada. Solo crea una tabla temporal de la sesión actual.
SET NOCOUNT ON;
CREATE TABLE #PedidosDemo (Id int PRIMARY KEY, Cliente nvarchar(80), Estado nvarchar(20), Importe decimal(12,2), Region nvarchar(20));
INSERT INTO #PedidosDemo VALUES
(1001,N'Estudio Norte',N'Completado',12400,N'Norte'),
(1002,N'Proyecto Sur',N'En proceso',8600,N'Sur'),
(1003,N'Taller Centro',N'Pendiente',5400,N'Centro'),
(1004,N'Estudio Costa',N'Completado',15200,N'Sur'),
(1005,N'Proyecto Uno',N'En proceso',9200,N'Norte'),
(1006,N'Taller Nuevo',N'Completado',7800,N'Centro');
DECLARE @Region nvarchar(20)=N'Norte', @Pagina int=1, @Tamano int=10;
SELECT Estado,COUNT(*) AS Pedidos,SUM(Importe) AS Total
FROM #PedidosDemo
WHERE (@Region IS NULL OR Region=@Region)
GROUP BY Estado;
SELECT Id,Cliente,Estado,Importe,Region,COUNT(*) OVER() AS TotalCoincidencias
FROM #PedidosDemo WHERE Region=@Region
ORDER BY Id OFFSET (@Pagina-1)*@Tamano ROWS FETCH NEXT @Tamano ROWS ONLY;
IF (SELECT COUNT(*) FROM #PedidosDemo WHERE Region=N'Norte')<>2 THROW 50001,'Conteo inesperado de fixtures',1;
IF (SELECT SUM(Importe) FROM #PedidosDemo)<>58600 THROW 50002,'Importe inesperado de fixtures',1;
DROP TABLE #PedidosDemo;
