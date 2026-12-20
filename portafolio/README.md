# Portafolio de Donato Aquino Barrios

Candidato local. Angular y API .NET de demostración. No se ha publicado sitio, contratado dominio, cambiado DNS ni reutilizado producción. Usa datos ficticios; no incluye las aplicaciones privadas ni sus nombres. La foto profesional es la autorizada por el titular. El fondo abstracto se generó con IA para esta entrega.

## Ejecutar

Requiere Node 22.22.3 y .NET 10. Desde `portafolio`, ejecutar `npm ci`. En terminales separadas:

```powershell
dotnet run --project api --urls http://127.0.0.1:5095
npm start
```

Abrir <http://127.0.0.1:4286>. La API escucha solo en loopback con ese comando; no tiene credenciales ni datos reales. El proxy Angular reenvía `/api` al puerto5095. No crea ni modifica bases persistentes. Los PDF y la foto se copian desde los originales autorizados al preparar los recursos.

Compilar con `npm run build` y `dotnet build api`. `dist/portafolio/browser` es la salida estática; la API requiere un proceso aparte. En esta máquina puede reutilizarse una unión de dependencias Angular existente, sin modificarla; para restaurar otro equipo usar el lockfile y `npm ci`.

## Demostraciones y límites

- Angular: filtros reactivos, tarjetas, modales, tabla e indicadores sobre fixtures.
- .NET: consultas acotadas, validación de estado/límite, conocimiento con fuente y manejo de consulta desconocida.
- SQL Server: `public/examples/operaciones-demo.sql` crea únicamente una tabla temporal y la elimina en la misma sesión. La API usa fixtures en memoria; no afirmar que esta demo tiene una base SQL persistente.
- IA: el flujo de conocimiento local es determinista, expresamente identificado. No realiza ASR/OCR ni llamadas a un modelo. La experiencia real de integración de IA se describe por separado; no atribuir al demostrador capacidades que no ejecuta.
- CVs en ambos idiomas sin salarios. La información de búsqueda de empleo y borradores se guarda sólo en `.privado`.

## Preparar alojamiento compartido

Puede evaluarse un virtual host separado en la infraestructura contratada, con dominio o subdominio propio, directorio/usuario y proceso independientes. Usar un upstream y puertos dedicados; no copiar la configuración de las otras aplicaciones ni tocar sus DNS. Verificar recursos/costos y titularidad del dominio antes de publicar. Una web estática puede mostrarse sin la API; en ese caso la demo identifica la desconexión. No hay nombre de dominio reservado ni compra autorizada por este archivo.

Antes de publicar: elegir dominio y alojamiento; revisar foto, textos y casos; verificar capacidad del servidor; configurar HTTPS, cabeceras, reverse proxy y fallback SPA; retirar `noindex` solamente en la entrega pública autorizada; validar accesibilidad y funciones. Los proyectos reales sólo se enlazan cuando estén publicados y su divulgación haya sido aprobada.
