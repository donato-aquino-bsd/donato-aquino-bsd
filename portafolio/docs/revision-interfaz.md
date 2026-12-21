# Revisión de interfaz y contacto

Se conserva una página principal con accesos a proyectos, experiencia, herramientas y contacto. Los detalles técnicos, ejemplos y documentos se amplían mediante modales. Los enlaces de CV español e inglés conviven en Experiencia.

La marca compacta DA · PORTAFOLIO y el selector Idioma / Language se adaptan al ancho disponible. En móvil, idioma y menú tienen 44 px de alto. El menú ofrece cierre mediante Escape desde sus enlaces, botón, fondo o selección de destino. Las animaciones respetan la preferencia de movimiento reducido.

Contacto mantiene tres pasos: interés, mensaje y datos. Nombre, correo, mensaje y autorización son obligatorios; empresa y alcance son opcionales. Hay dos salidas: correo con adjuntos o mensaje preparado para WhatsApp. Abrir WhatsApp no se registra como mensaje enviado. Ver [Configuración y recuperación del contacto](contacto.md).

Validación realizada: compilación Angular y API, 29 comprobaciones aisladas del backend, cobertura de diccionarios para seis idiomas y observación de escritorio 1280 px, móvil 390/320 px y RTL 768 px. No se enviaron mensajes reales en esta revisión. No acredita Safari ni dispositivos físicos no probados.

Referencias de estructura consultadas: [Brittany Chiang](https://brittanychiang.com/), [Josh W. Comeau](https://www.joshwcomeau.com/) y [Bruno Simon](https://bruno-simon.com/). Se tomaron como comparación de enfoques; no se copió su diseño ni contenido.

## Selectores y modales

Los cinco selectores de página, CV e idioma/voz/velocidad del asistente reutilizan `TechSelect`. El panel usa la capa superior del navegador para evitar recortes dentro de los modales; incluye selección visible, foco, flechas, Inicio/Fin, escritura para localizar opciones, Enter, Escape, Tab y cierre al pulsar fuera. Cada opción mantiene un área táctil mínima de 44 px. El selector compacto conserva su altura y el nombre del idioma.

Las barras de documentos y cierres de documentos, experiencia y asistente usan controles de 44 px de alto; las acciones se redistribuyen al cambiar el ancho. En móvil, Explorar proyectos / Ver CV, ambos CV y LinkedIn / GitHub se apilan con igual ancho y 12 px de separación. Los controles de página y zoom del PDF usan formato numérico del idioma seleccionado.

No existen campos de fecha ni cantidades editables en este formulario. No se añadieron fechas ficticias ni ceros a campos opcionales. Para futuras fechas de operación puede usarse la fecha local actual; las fechas históricas deben seguir vacías hasta conocerse. Una cantidad real puede comenzar en cero, pero página y zoom conservan sus valores válidos de 1 y 100 %.

Verificación adicional: cinco desplegables integrados, lista de idiomas y selección por teclado observadas; cambio del CV de Español a English; desplegable de velocidad dentro del asistente sin recortes; botones del visor de 44 px y pares de acciones de igual ancho en 390 px sin desbordamientos. 469 claves presentes en los seis diccionarios. Se reforzó el verificador para reconocer comillas simples, dobles y llamadas formateadas en varias líneas.
