# Guía de mantenimiento del portafolio de Wilmer Pelicó

Este archivo cubre la raíz del sitio y sus subdirectorios. El portafolio es estático y se publica en GitHub Pages. Mantén los textos en español, la identidad P3L1CO y las rutas relativas para poder abrir las páginas tanto desde el disco como desde una subruta web.

## Registro de cambios del 30 de diciembre de 2026

La comparación con `WilmerE/WilmerE.github.io`, rama `main`, revisión `bf57d238c7bb04ddd443b4d8774180b6d32ebb52`, identificó doce archivos existentes modificados y dos nuevos, contando esta guía. Los originales privados de los doce archivos coinciden byte por byte con esa revisión. Las pruebas y las copias de recuperación se mantuvieron fuera del sitio.

### Portada, navegación y proyectos

- **`index.html`**. Se agruparon los controles de Clientes y el enlace circular dorado «Bajar a Habilidades». Su destino es `#habilidades-section`. La sección puede recibir el foco y tiene un título asociado. Se añadieron indicaciones distintas para ratón y pantalla táctil, la cuarta categoría «Bases de datos», su icono y el anuncio accesible de los cambios en la cuadrícula. Se versionaron el nuevo CSS y el JavaScript modificado.
- **`css/portada.css`**, nuevo. Se habilitó el desplazamiento vertical nativo sobre el fondo, el título central y los logos, incluso con zoom. Se definieron el tamaño y el contraste de la flecha, la adaptación de los controles a pantallas estrechas y el selector de habilidades en dos columnas para móvil. Se añadieron las etiquetas de herramientas, las barras de progreso y ajustes para movimiento reducido. Este CSS se carga después de `css/estilos.css` y solo en la portada.
- **`js/habilidades-modern.js`**. Con un dedo, el gesto vertical desplaza la página y el horizontal mueve el conjunto de logos. Se mantienen el zoom con dos dedos, el arrastre con ratón, las flechas del teclado, el zoom manual, el restablecimiento y la pausa. Se liberan los punteros al terminar o cancelar el gesto. La flecha usa la navegación nativa al ancla para trasladar el foco. Se añadieron estados `aria-pressed`, la cancelación de actualizaciones pendientes al cambiar de categoría y tarjetas con listas de herramientas.
- **`proyecto-parroquia.html`**. Se retiró el enlace externo «Visitar la web pública». Se mantuvieron la tarjeta del proyecto en la portada, la página interna, sus seis capturas, los enlaces de ampliación, los créditos y la descripción técnica.

Los porcentajes de la categoría **Bases de datos** se definen en `skillsData.datos`. Son estimaciones por grupo. No asignes porcentajes individuales a las herramientas sin indicación del propietario.

| Grupo | Herramientas | Dominio mostrado |
| --- | --- | --- |
| Administración SQL (DBA) | MySQL, SQLite, PostgreSQL y MariaDB | Más del 80 % |
| Plataformas en la nube | Firebase y Supabase | 70 % |

La primera barra toma el 80 % como límite inferior y el texto indica que se supera. Las categorías Diseño Gráfico, Backend y Frontend mantienen sus valores anteriores.

### Materiales del ciclo 2027

Se sustituyeron los nueve HTML de `clases/2027/` por archivos protegidos autocontenidos. Se conservaron los nombres y las rutas del catálogo `proyecto-docencia.html`. El prototipo inicial de mapa de bits se probó aparte. La entrega usa la versión real del directorio de clases.

| Archivo | Funciones conservadas y comprobaciones específicas |
| --- | --- |
| `mapa-de-bits.html` | Trazo, deshacer, rehacer, reinicio, umbral del 60 %, PNG, cuatro ejercicios, recuperación tras recargar, bloqueo de identidad y cambio de alumno. |
| `vectores-y-troquel.html` | Trazado por pasos, reinicio, formulario de entrega, copia de código y descarga PNG. |
| `impresion.html` | CMYK, ampliación, simulación de semitonos y DPI, ficha PNG. |
| `modelo-3d.html` | Altura, vista plana, cámara, zoom y coordenadas XYZ. |
| `fotografia.html` | Captura simulada, galería, JPEG original y entrega PNG. |
| `video.html` | Línea de tiempo, avance, duplicación, eliminación de fotogramas y uso del clip en el cálculo. |
| `diseno-ia.html` | Votación, visor, zoom, reinicio y selección local de recursos. |
| `examen-portadas.html` | Temporizador, control de ocho respuestas, notas manuales, entrega PNG y bloqueo tras finalizar. |
| `guia-docente.html` | Rúbrica y cotejo, recuperación de evaluación, descarga TXT, confirmación de borrado e inicio de impresión. Reservar su clave al personal autorizado. |

#### Acceso e identidad visual

- Cada formulario muestra «Vista protegida» y «Acceso exclusivo para estudiantes y personal docente del colegio». Incluye el título, una ilustración propia del material, el logotipo dorado P3L1CO, los colores azul, marfil y dorado, la tipografía Arvo con su licencia y el icono del sitio. Hay control para mostrar u ocultar la contraseña y un mensaje de fallo de autenticación.
- «Solicitar contraseña por correo» abre un borrador `mailto:` dirigido a `wilmerpelico22@gmail.com`. Incluye el material, el archivo, el ciclo y campos para nombre y grado, sección o cargo. El solicitante elige la cuenta y envía el mensaje. La verificación de pertenencia al colegio es manual. No hay credenciales SMTP ni envío automático.
- Se usa una contraseña independiente por archivo. El generador privado de Node.js cifra los bytes originales con PBKDF2-SHA256, 310 000 iteraciones, salt aleatorio de 16 bytes y AES-256-GCM con IV aleatorio de 12 bytes. En `script#encrypted-payload`, el JSON contiene `salt`, `iv` y `data` en Base64. El campo `data` concatena el texto cifrado y la etiqueta de autenticación de 16 bytes.
- Web Crypto autentica el contenido antes de cargarlo en un iframe con `srcdoc`. El aislamiento permite scripts y solo los permisos adicionales que requiere cada actividad, sin `allow-same-origin`. Se retira el enfoque automático problemático de botones internos al renderizar. Se conservan las alternativas de copia manual, las descargas y los formularios locales. Las confirmaciones de borrado de la guía usan diálogos internos.
- La página principal gestiona el almacenamiento cifrado mediante mensajes del iframe. Valida la ventana emisora, el origen opaco, el tipo, el puerto de respuesta y los datos. Usa una clave derivada por separado, un IV nuevo por escritura, confirmación y escrituras en orden. El mapa usa `sessionStorage` por pestaña y la guía usa `localStorage` para la evaluación. La ruta y la versión cifrada identifican el guardado. Exporta el trabajo pendiente antes de cambiar cualquiera de ellas.

#### Mantenimiento y privacidad

1. Edita los originales privados fuera del repositorio. Genera cada envoltorio desde el original correspondiente, evitando cifrar una página de acceso ya protegida. El kit privado incluye los nueve mandatos individuales y los scripts de generación, validación y prueba. Las contraseñas se mantienen por separado.
2. Comprueba que una clave ajena y un contenido alterado fallen y que la clave correcta reproduzca los bytes originales. Verifica el título y el archivo en el borrador de correo sin enviar mensajes.
3. Publica únicamente el HTML protegido de cada actividad. Excluye claves, originales, copias, ZIP privados, perfiles de navegador, datos de estudiantes y descargas de prueba. No anotes secretos ni datos de inicio de sesión en esta guía.
4. El contenido abierto puede inspeccionarse desde el navegador. Los nueve originales ya eran públicos en la revisión de referencia. Sustituirlos en la versión actual conserva las revisiones anteriores. Cualquier decisión sobre el historial requiere un tratamiento separado con el propietario.

### Preparación local para Git

- La carpeta inicial era una copia sin metadatos Git. Se recuperó el historial de la rama `main` desde `WilmerE/WilmerE.github.io` y se vinculó la copia al remoto `origin` sin reemplazar los archivos locales. La selección de cuenta y la identidad de autor se limitaron al repositorio.
- La autoría usa el nombre de la cuenta propietaria y su dirección privada de GitHub. La autenticación HTTPS se gestiona con Git Credential Manager. Las credenciales y la configuración local de Git quedan fuera del sitio.
- Se compararon las versiones originales con la revisión de referencia y se comprobó la conexión mediante una simulación de push.
- La licencia de Arvo incrustada conserva saltos de línea de Windows y un espacio al final de una línea. Esto puede generar avisos en `git diff --check`. Si se normaliza el texto en otra entrega, actualiza las huellas de los HTML publicados en el kit privado.

## Teoría del color aplicada · 1 de enero de 2027

El catálogo tiene diez materiales. `teoria-del-color.html` aparece junto a imagen y vectores. Su kit privado complementa el de los nueve materiales iniciales y permite regenerar únicamente este laboratorio. Conserva el formulario común con la ilustración de la rueda cromática y comprueba los 15 ejemplos, las armonías, las proporciones de tres y cinco colores y la copia manual de la paleta.

## Comprobaciones antes de publicar

- Ejecuta `node --check js/habilidades-modern.js` y `python scripts/versionar.py --check` desde la raíz. Si cambian recursos locales, ejecuta `python scripts/versionar.py` y revisa los enlaces actualizados antes de incluirlos.
- Prueba `index.html` en móvil y escritorio. Desliza verticalmente sobre el centro y sobre un logo, también con la vista ampliada. Comprueba el arrastre lateral, el gesto de dos dedos, el teclado, la pausa y el salto a Habilidades. Revisa las cuatro categorías y que ninguna tarjeta desborde.
- Abre la ficha de la parroquia desde Proyectos. Comprueba sus seis capturas y la ausencia del botón de salida al sitio parroquial. Verifica también todos los enlaces del catálogo docente.
- En la entrega se validaron las páginas protegidas con Node.js y Chrome por archivo local y servidor estático local. Se probaron los gestos en Chrome con emulación táctil y anchos de 320 a 1366 píxeles. Queda comprobar el dominio HTTPS tras desplegar, los permisos en teléfonos físicos, el cliente de correo y la impresión física.
- Revisa `git status --short --branch`, `git diff --stat` y `git diff --cached --stat`. Confirma la cuenta y el remoto antes de publicar. En equipos compartidos, limita la identidad de Git a este repositorio. Conserva los ajustes de otros proyectos y no guardes tokens en las URL.
