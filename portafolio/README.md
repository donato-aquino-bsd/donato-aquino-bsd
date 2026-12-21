# Portafolio de Donato Aquino Barrios

Candidato local en Angular y .NET. Información profesional real y autorizada del CV; sin clientes, pedidos, importes o estadísticas ficticias. Foto profesional autorizada y fondo tecnológico construido con código. No se publicaron dominio, DNS ni servicios de producción.

## Ejecución y recuperación

Raíz obligatoria: C:/Users/admin/Documents/Proyectos2026/perfil-profesional. Desde portafolio: npm ci y, en terminales separadas:

~~~powershell
dotnet run --project api --urls http://127.0.0.1:5095
npm start
~~~

Abrir http://127.0.0.1:4286. La API escucha únicamente en loopback con ese comando. VS Code tiene las dos tareas en portafolio/.vscode/tasks.json. Requiere Node22.22.3 y .NET10. Las dependencias de esta máquina pueden estar enlazadas a un árbol ya instalado; para restaurar otro equipo usar npm ci con el lockfile. Build: npm run build y dotnet build api. Salida web dist/portafolio/browser; la API requiere proceso separado.

La clave propia se lee desde OPENAI_API_KEY en el archivo .env.local de la raíz profesional (dos niveles por encima de api) o desde la configuración del entorno del servidor. No se copia al frontend, ni a Git, ni al ZIP de Drive. Al recuperar en otro equipo, aprovisionar el secreto por un canal seguro; el respaldo deliberadamente no lo contiene. No imprimirlo en consola ni guardarlo en documentación.

## Donato · Asistente de IA

Botón flotante con cara de robot, diálogo tecnológico azul/violeta/cian, consulta abierta sobre experiencia y reproductor azul semitransparente. Al abrir, intenta reproducir un saludo que identifica al asistente y la voz como IA. Si el navegador exige interacción adicional, se muestra el botón de reproducción. Controles accesibles: reproducir/pausar, avance por teclado/táctil, tiempo, silenciar, detener, desactivar voz y escuchar cada respuesta. Cerrar detiene audio y cancela solicitudes en curso.

- Configuración independiente: api/appsettings.json, sección PortfolioAi. Comparte la configuración de proveedor/modelo/voz de la integración existente del asistente existente sin modificar la otra aplicación ni utilizar sus datos privados.
- Conocimiento: api/professional-knowledge.json, sólo hechos profesionales aprobados. No se lee la carpeta privada ni se envían los CV completos con datos de contacto al modelo. Actualizar ese archivo al cambiar los hechos verificados.
- Texto: Responses API, gpt-4.1-mini, store=false, máximo400 tokens de salida. Contexto de seis mensajes del mismo panel; sin base persistente ni historial entre contactos.
- Voz heredada del asistente existente: gpt-4o-mini-tts, cedar, voz cálida y pronunciación según el idioma elegido. Los modelos y voz se pueden cambiar en configuración del servidor.
- Límites globales del proceso:30 consultas y40 solicitudes de voz por hora, sin cola automática. No equivalen a un límite monetario; los reinicios reinician estas ventanas. Definir un límite de gasto en el proyecto/clave de OpenAI antes de la publicación pública.
- La API acepta sólo IDs de respuestas emitidas para generar audio, no texto arbitrario de visitantes. Caché de respuestas temporal (20min, máximo100) y saludo de voz en RAM; no guarda archivos de audio, transcripciones ni conversaciones en disco. Cada navegador conserva como máximo cuatro audios en memoria hasta cerrar/recargar.
- Si hay errores de proveedor, permisos o límite, muestra un aviso concreto y conserva el acceso al CV. No simula respuestas ni reproduce voces locales como si fueran del proveedor.

ATENCIÓN antes de producción: la documentación oficial consultada el20/12/2026 anuncia la retirada de Speech API el6/01/2027. Esta adaptación reutiliza la integración existente actualmente comprobada; revisar y migrar el proveedor de voz antes de ese plazo. Fuente: https://developers.openai.com/api/reference/resources/audio/subresources/speech/methods/create . La prueba local no acredita vigencia futura de ese modelo.

## Documentos y materiales

CV Español, CV English y foto se abren dentro de la página, con cierre, pantalla completa, apertura aparte y descarga del original. Los PDF se dibujan con PDF.js (Mozilla), con paginado, zoom y ajuste fuera de la página; permiten desplazamiento táctil y conservan apertura aparte/descarga. El worker, fuentes y recursos se sirven desde el propio sitio, sin CDN externo. La biblioteca se carga sólo al abrir un PDF. La foto ampliada conserva su encuadre completo.

El registro mediaAssets sólo admite recursos locales revisados; no incorpora URLs de consultas o del chat. Contempla video HTML5 con controles y sin autoplay, pero no hay un video profesional autorizado añadido: no afirmar una prueba de video real. Para incluirlo, adjuntar material propio/autorizado, registrarlo y verificarlo.

## Publicación pendiente

No colocar localhost en los perfiles externos. Elegir alojamiento/dominio, comprobar capacidad y costos, configurar HTTPS, reverse proxy, secreto del servidor y AllowedHosts con el dominio real. La web conserva noindex hasta autorización de publicación. Añadir medidas contra abuso y cuotas duraderas si se expone públicamente o se ejecutan varias réplicas. No copiar DNS/configuraciones productivas de otras aplicaciones. Una web sin API puede mostrar información profesional y los documentos, pero el asistente necesita la API y su clave. Validar voz vigente, cuotas y navegador móvil antes de publicar.

## Conversación y preferencias

La conversación es la única zona desplazable. Pregunta, campo, Enviar y controles inferiores permanecen visibles; la altura sigue al viewport visual cuando cambia. El reproductor es compacto y azul. Condiciones de uso y privacidad se consultan desde un panel desplegable, sin un bloque permanente bajo el campo.

Preferencias disponibles: idioma automático o español, inglés, portugués, árabe, ucraniano y ruso; voz Cedar/Coral y velocidad0.75/1/1.25. Valores iniciales: automático según idioma del dispositivo, Cedar, velocidad normal y voz activada. Se recuerdan sólo estas preferencias en localStorage del mismo navegador, nunca las conversaciones o credenciales. Restablecer vuelve a los valores iniciales. Los idiomas y velocidades se validan en el servidor; el caché de voz distingue idioma, voz y velocidad.

Los botones principales del sitio usan azul verdoso y el borde cian del robot. Enviar mantiene el azul aprobado.

## Robot flotante arrastrable

El botón se mueve con gestos de puntero/táctiles y mouse, sin confundir arrastre con clic. Queda contenido dentro de la pantalla, recuerda su posición proporcional en este navegador y se ajusta al cambiar tamaño. Flechas para mover con teclado; Inicio para restablecer la posición. Se guarda sólo esa preferencia de posición, sin datos de conversación.

## Idiomas y presentación animada

Seis idiomas disponibles en el selector: Español, English, Português, العربية, Українська y Русский. Automático aparece primero y toma el primer idioma compatible de navigator.languages, sin consultar ubicación ni IP; si no hay uno compatible, usa español. La elección manual se recuerda en el navegador y se comparte entre la página y el asistente. El árabe activa dirección RTL. Los PDF conservan sus idiomas reales Español/English; no se presentan como traducciones adicionales.

Los diccionarios locales public/i18n tienen233 entradas por idioma. Se cargan sin solicitar traducción de pago en cada visita. Texto/atributos, metadatos, controles, visor y mensajes fijos se localizan; las respuestas de IA se generan en el idioma elegido aunque la pregunta esté en otro. api/assistant-locales.json contiene los saludos y la configuración regional, derivados del mismo contenido aprobado. npm run verify:locales comprueba claves, política de detección y saludos. Las traducciones se generaron con IA y se revisaron por cobertura, marcas, hechos de muestra y diseño; no equivalen a una revisión lingüística humana completa.

El robot conserva su SVG: parpadeo, boca e inclinación suave; el contorno tiene un aro cálido giratorio blanco/amarillo. El fondo usa una cuadrícula, código en movimiento, destellos suaves y una red decorativa de datos con ocho nodos, anillos y pulsos. Son elementos de presentación, no actividad ni métricas reales de un sistema. No usa videos de fondo, canvas de animación, datos privados ni servicios externos para dibujarlo. La foto profesional conserva su recurso original. Se respetan las preferencias de movimiento reducido, y el diseño mantiene texto estable y controles por encima de la escena.

El icono de la pestaña utiliza la misma fotografía profesional aprobada de los perfiles, referenciada directamente desde /images/donato-aquino.jpg. No se modifica la foto ni se genera una identidad alternativa.

El robot tiene32px de margen derecho inicial (o el área segura mayor del dispositivo) y el arrastre conserva al menos24px hasta los bordes, para dejar espacio al halo.

La etiqueta principal destaca TRABAJO REMOTO en lugar de ubicación, con su traducción en los seis idiomas. Los hechos y documentos profesionales conservan su información original.

La ventana del asistente y los mensajes muestran luces de contorno en órbita: tres acentos cian/violeta/blanco cálido en el panel y trazos más suaves en los mensajes. El efecto no captura eventos, no cambia el tamaño ni cubre el texto, y respeta movimiento reducido.

El reproductor sustituye la barra de avance por una forma de onda real calculada localmente con Web Audio API/AnalyserNode y dibujada en Canvas. Se toma la amplitud de las muestras del mismo audio que se está reproduciendo, hasta20 dibujos por segundo; al pausar/detener se muestra una línea tranquila. Conserva tiempo, reproducción y silencio. El contexto de audio se inicia con la interacción, se suspende al cerrar y se libera al destruir la vista. No se envían muestras a servicios externos; con movimiento reducido se usa una vista estática.

El recuadro de audio comparte el gradiente azul verdoso y borde cian del botón Explorar proyectos. La onda reemplaza la línea de avance en el espacio entre tiempo y silencio.

## Tecnología utilizada

| Parte | Tecnología real |
| --- | --- |
| Aplicación e interacción | Angular22, TypeScript6, Angular Signals, formularios Angular y HTML |
| Diseño y efectos | CSS propio, media queries, gradientes, máscaras, propiedades CSS registradas y keyframes |
| Robot y escena de datos | SVG; eventos Pointer Events, captura de puntero y controles de teclado |
| Audio y ondas reales | HTMLAudioElement, Web Audio API, MediaElementAudioSourceNode, AnalyserNode, Canvas2D y requestAnimationFrame limitado a20fps |
| Asistente | C# y ASP.NET Core/.NET10, HttpClient y límites de solicitudes |
| Modelos configurados | OpenAI Responses API con gpt-4.1-mini; Speech API con gpt-4o-mini-tts y voz Cedar predeterminada |
| Conocimiento e idiomas | JSON, servicio de internacionalización propio, navigator.languages y preferencias del navegador |
| Documentos | PDF.js6.4.299, Canvas y visor modal propio |
| Desarrollo y compilación | Visual Studio Code, Codex, Node.js22 y npm/Angular CLI |
| Control y recuperación | Git, GitHub, Drive privado, ZIP con manifiesto y verificación de hashes; Python para empaquetado |

Las herramientas que aparecen como habilidades del profesional son parte del CV; esta tabla describe específicamente la implementación del portafolio. Las ondas se calculan en el navegador a partir del audio ya recibido, sin llamadas adicionales al proveedor de IA.

### Presentación, valores y CV bilingüe
Las tarjetas de perfiles muestran nombres/usuarios públicos verificados; las direcciones de edición de cuentas no se presentan como perfiles públicos. Los valores y el código de conducta son principios profesionales expresados por el titular, sin certificaciones ni evaluaciones externas implícitas. La misma información se incorpora a la base del asistente.

El acceso principal al CV elige Español para idioma español y English para los demás. En modo automático usa el idioma del dispositivo; una selección explícita del idioma de página prevalece. El visor permite cambiar entre ambos documentos y recrea el renderizador para no mantener páginas del archivo anterior. La fotografía sólo ofrece visualización y pantalla completa; los documentos conservan apertura y descarga.

La interfaz pública no muestra etiquetas del entorno. Circuitos, contornos y destellos usan CSS y respetan movimiento reducido. La documentación conserva los datos técnicos necesarios para recuperación.

### Referencias de experiencia y tecnología
`api/professional-experience.json` es el contenido compartido por las fichas Angular y la base del asistente. Incluye ocho tecnologías y ocho tipos de solución, con conceptos, experiencia aplicada, ejemplos, versiones verificadas y fuentes oficiales. Angular22 y .NET10 se comprobaron en los manifiestos de los proyectos recientes; el historial de AngularJS, Angular desde 11, .NET desde 2.0, .NET Framework desde 4 y .NET Core fue confirmado posteriormente por el titular; no se infieren años adicionales. Las fichas no contienen nombres de aplicaciones privadas.

Las referencias de código apuntan exclusivamente al repositorio público de este portafolio: interfaz, internacionalización, visor PDF e integración del asistente. No equivalen a publicar código de clientes ni a afirmar que el código público implementa todo un comercio electrónico, Data Warehouse o servicio externo. Cuando no hay un ejemplo público adecuado, la ficha ofrece texto y documentación oficial.

La franja de tecnologías, los botones de consulta y las tarjetas de experiencia abren un único visor accesible, con cierre por Escape, retorno del foco y desplazamiento dentro del modal. `npm run verify:locales` comprueba también el contenido dinámico y el alcance de enlaces de código. El nuevo JSON se incluye en build/publish de .NET y se importa en la compilación Angular. La compensación pública queda sin cifra.

### Ejemplos y enlaces oficiales
Las etiquetas de herramientas abren documentación oficial desde `src/technology-links.ts`. Las versiones históricas representan experiencia declarada; las guías de instalación actuales se mantienen separadas de esos enlaces. Los botones principales de tecnología abren primero la experiencia profesional.

El filtro de cada ficha es un ejemplo ejecutable de Angular Signals y `computed`, sobre la información pública del mismo catálogo. El programa `examples/ConsultaExperiencia` compila y consulta ese JSON con C#/.NET10. `examples/consulta-referencias.sql` se genera con `node scripts/generate-sql-example.mjs`, trabaja con una variable de tabla y no escribe objetos persistentes. Se verificó su ejecución con SQL Server y la del programa .NET; no usan servicios externos ni credenciales de clientes.

La tipografía elimina el espaciado negativo fijo de títulos; las fichas permiten desplazamiento táctil y lectura RTL. Los textos nuevos se incluyen en los seis idiomas y se comprueba su cobertura y puntuación básica. Una validación automática no equivale a revisión lingüística nativa completa.

El correo aquino-92@hotmail.com y WhatsApp +52 235 103 8720 son contactos profesionales públicos autorizados. Se muestran con enlaces `mailto:` / `wa.me` y el asistente puede compartirlos desde `publicContact`; esta excepción no habilita divulgar otros datos privados, salarios o secretos.
