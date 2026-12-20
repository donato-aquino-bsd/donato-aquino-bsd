# Preparación de entrevistas técnicas

Usar el CV y las presentaciones de `presentaciones/`. Practicar respuestas de 60–90 segundos y profundizar sólo cuando lo soliciten. Los ejemplos del portafolio usan datos ficticios; no convertirlos en casos productivos ni métricas de clientes.

## Presentación de 60 segundos

«Soy Donato Aquino Barrios, desarrollador Full Stack con más de cinco años en Angular y SQL. Mi experiencia combina interfaces web, .NET / MVC, integración de datos y Data Warehouse con SQL Server y Teradata. En BSD Enterprise participo en sistemas empresariales y procesos ETL; de forma independiente desarrollo portales, comercio electrónico y automatización. También integro IA mediante API y manejo de conocimiento y contexto, con aproximadamente dos años a nivel intermedio. Busco una oportunidad remota en la que pueda contribuir desde la interfaz hasta los datos».

## Simulación de 35 minutos

| Tiempo | Ejercicio | Evidencia que debes explicar |
| --- | --- | --- |
| 0–5 min | Presentación y trayectoria | Puestos y fechas del CV; meses aproximados cuando corresponda |
| 5–13 min | Angular | Filtrar pedidos, estado vacío, cambio de estado y cierre accesible del modal local |
| 13–21 min | SQL | Ejecutar el script temporal, explicar filtro, suma, paginación y orden estable |
| 21–28 min | .NET e integración | Validación, códigos HTTP, límites y separación de datos ficticios |
| 28–33 min | IA | Diferencia entre recuperación de conocimiento, modelo generativo, contexto y revisión humana |
| 33–35 min | Preguntas | Equipo, alcance, proceso técnico, modalidad y expectativas |

## Preguntas y guía de respuesta

**¿Cómo evitas respuestas de búsquedas antiguas en Angular?** Explica cancelación de observables anteriores con `switchMap`, debounce cuando corresponda y estados explícitos. Diferencia búsqueda cancelable de una mutación que requiere reconciliación; no cancelar ni repetir un efecto confirmado como si fuera una lectura.

**¿Cuándo agregarías un índice?** Parte de la consulta, filtros, joins, selectividad y plan observado. Considera el costo de escritura y almacenamiento. No prometas que todos los índices mejoran todo ni agregues uno por columna sin medir.

**¿Un timeout significa que una operación no ocurrió?** No. Distingue fallo confirmado de resultado incierto, conserva un identificador y reconcilia antes de reintentar una mutación. En una consulta de lectura, acota parámetros y revisa bloqueo, plan, volumen y conectividad.

**¿Cómo pruebas una API?** Casos válidos, filtros, datos vacíos, parámetros fuera de rango, error de dependencia y códigos HTTP. La API del portafolio es una demo sin autenticación porque sólo expone fixtures; una aplicación con datos reales necesita los controles de su dominio.

**¿Qué hiciste con IA?** Describe integración de servicios/modelos mediante API, instrucciones, conocimiento y contexto. Aclara que el demostrador local es determinista y no llama a un modelo. No afirmar entrenamiento de modelos fundacionales.

**¿Qué nivel de inglés tienes?** «Puedo leer documentación técnica a nivel intermedio. Mi conversación oral todavía es limitada; prefiero un equipo donde pueda trabajar principalmente en español».

## Ejemplo de incidencia sin inventar resultados

Organiza una situación real en cuatro partes: problema observado, responsabilidad propia, cambio implementado y comprobación. Puedes explicar consultas demasiado amplias, pérdida de contexto o recuperación de un proceso, sin nombres de aplicaciones privadas. Si no mediste una reducción de tiempo, no inventes porcentajes: explica qué comprobación sí realizaste y qué falta medir.

## Hoja de autoevaluación

Puntuar claridad, precisión técnica, evidencia y reconocimiento de límites de 0 a 2. Repetir sólo los puntos débiles. Las respuestas reales del titular deben revisarse en una sesión de práctica; esta guía no acredita que ya se haya realizado una entrevista simulada.
