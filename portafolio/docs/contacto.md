# Contacto profesional

El formulario se encuentra en `#contacto`. Ofrece tres pasos: interés, mensaje y datos para responder. Los servicios, alcance, empresa y adjuntos son opcionales; nombre, correo de respuesta, mensaje y autorización de contacto son obligatorios.

El destinatario se configura exclusivamente en el servidor. El visitante no puede cambiarlo. Se utiliza `Reply-To` para responder a quien escribió. La interfaz no publica teléfono ni correo directo del titular.

## Configuración de Gmail

La configuración privada se guarda en `.env.local`, en la raíz del perfil profesional, fuera de la carpeta publicada. También puede inyectarse mediante la configuración segura del alojamiento.

Variables:

```text
PORTFOLIO_CONTACT_EMAIL=
PORTFOLIO_CONTACT_WHATSAPP=
PORTFOLIO_MAIL_SENDER=
PORTFOLIO_MAIL_USER=
PORTFOLIO_MAIL_PASSWORD=
```

La contraseña es una contraseña de aplicación de Google, no la contraseña habitual de la cuenta. El titular debe crearla personalmente y guardarla por un canal privado. No escribirla en chat, capturas, commits o respaldos. Google requiere verificación en dos pasos y la opción puede no estar disponible según la configuración de la cuenta. [Ayuda oficial](https://support.google.com/accounts/answer/185833).

La cuenta autenticada debe coincidir con el remitente. Se usa MailKit, `smtp.gmail.com`, puerto587 y STARTTLS obligatorio, con validación normal de certificados. No se inventan direcciones no-reply. El proveedor recibe un mensaje HTML/CSS y una alternativa de texto, además de los adjuntos.

Al configurar el dominio público, añadir su origen exacto a `PortfolioContact:AllowedOrigins`. No utilizar comodines. Reiniciar la API después de aprovisionar los secretos. `GET /api/contact/options` sólo informa disponibilidad y límites; no devuelve cuentas ni credenciales.

## Límites y estados

- Hasta dos archivos de1MiB cada uno: PDF, DOCX sin macros, TXT UTF-8, PNG o JPEG. Se valida extensión, tamaño y estructura/firma básica; esto no certifica ausencia de malware.
- Los datos y adjuntos no se escriben a disco ni a una base del portal. El correo permanece en los buzones implicados según las políticas de esos proveedores.
- El servidor mantiene durante24horas un recibo en memoria con identificador, estado y huella del contenido; no el contenido de la consulta. Los recibos se pierden al reiniciar. El límite actual es256 recibos y seis intentos de envío por diez minutos, compartidos por esta instancia.
- Un resultado exitoso significa aceptación del proveedor para entrega, no confirmación de recepción ni lectura.
- Si el resultado del transporte es incierto, no se reintenta automáticamente. La interfaz conserva la consulta en esa pantalla y evita otro envío de la misma solicitud.
- Antes de completar la configuración, no se habilita el botón de envío ni se muestra un éxito simulado.

## Pruebas y restauración

```text
dotnet run --project tests/ContactChecks
npm run verify:locales
npm run build
dotnet build api
```

Las pruebas de `ContactChecks` utilizan transporte HTTP simulado, sin correos externos. Cubren validación, HTML, destinatario fijo, Reply-To, adjuntos, deduplicación e incertidumbre. No prueban la autenticación SMTP real: después de guardar la credencial, realizar un único envío supervisado al titular y verificar su recepción.

El transporte alternativo Microsoft Graph queda disponible mediante configuración `Transport=microsoft` y sus credenciales privadas; no está activado. No se solicitó ni concedió acceso nuevo a Microsoft para este formulario.

La restauración requiere código y datos de Drive, más aprovisionamiento separado de secretos. Los respaldos excluyen `.env.local`; nunca se debe dar por recuperado un envío real sólo por restaurar el repositorio.
