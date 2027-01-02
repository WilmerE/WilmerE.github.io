# P3L1CO · Portafolio de Wilmer Pelicó

[Visitar el portafolio](https://wilmere.github.io/) · [Ver proyectos](https://wilmere.github.io/#proyectos) · [Servicios especializados](https://wilmere.github.io/#servicios)

El portafolio reúne trabajos de desarrollo web y móvil, videovigilancia, diseño gráfico y docencia. Es un sitio estático en HTML, CSS y JavaScript que se puede abrir sin instalar dependencias ni compilar el proyecto.

## Proyectos destacados

En escritorio, las primeras nueve tarjetas forman tres filas de tres. **Antojitos Nila’s** y **Clases de Diseño Computarizado** cierran la sección, cada una en una fila de ancho completo.

| Proyecto | Qué se puede consultar |
| --- | --- |
| [Sistema Publiprim](proyecto-publiprim.html) | Registro y seguimiento de pedidos, ventas y egresos de la imprenta. |
| [Tienda Publiprim](proyecto-tienda-publiprim.html) | Catálogo, detalle de productos y proceso de pedido. |
| [Parroquia San Miguel Arcángel](proyecto-parroquia.html) | Portal público, agenda, anuncios y gestión de constancias. |
| [Formulario para auditoría](proyecto-camotan.html) | Encuesta de Paz y Desarrollo en Camotán con preguntas en audio, respuestas ilustradas y panel de administración. |
| [Sistema de Seguridad Integrado](proyecto-seguridad.html) | Diseño del sistema de videovigilancia, alarmas y respaldo eléctrico para A tu Medida. |
| [Simulación 3D de Cámaras de Seguridad](proyecto-simulacion.html) | Planificación de la ubicación y la cobertura de las cámaras antes de instalarlas. |
| [Diseño Gráfico & Multimedia](diseno-grafico.html#proyectos) | Animaciones de marca e invitaciones digitales de boda. |
| [Playlist de Adoración](playlist/index.html) | Reproductor web con selección de audios del dispositivo y avance automático entre pistas. |
| [Llave en Mano](proyecto-creditos.html) | Aplicación Flutter para consultar saldos y registrar cobros de V&S Inversiones, incluso sin conexión. |
| [Antojitos Nila’s](proyecto-nilas.html) | Línea gráfica, rotulación, menús y visualización 3D del interior para la apertura del restaurante. |
| [Clases de Diseño Computarizado](proyecto-docencia.html) | Diez materiales interactivos del ciclo 2027 para 4.º y 5.º de Bachillerato del Colegio Monseñor Aníbal Casasola, donde imparto clases desde 2025. |

## Vista previa local

Abre [index.html](index.html) en el navegador. Para probar también la carga de la lista de reproducción por HTTP, ejecuta estos comandos con Git y Python 3 instalados.

```sh
git clone https://github.com/WilmerE/WilmerE.github.io.git
cd WilmerE.github.io
python3 -m http.server 8000 --bind 127.0.0.1
```

Si ya tienes el repositorio, basta con ejecutar el último comando desde su raíz. Abre [el sitio local](http://127.0.0.1:8000/) y usa `Ctrl+C` en la terminal para detener el servidor.

El [reproductor](playlist/index.html) lee [playlist.json](playlist/media/playlist.json) por HTTP. Cada pista necesita un archivo de audio en la ruta indicada, relativa a `playlist/`. Al abrir la página directamente con `file://`, usa **Elegir audios del dispositivo**. Esos archivos se reproducen en el navegador y se mantienen en el dispositivo.

## Mantenimiento

### Actualizar la caché al publicar

Después de modificar CSS o JavaScript, ejecuta `python3 scripts/versionar.py` desde la raíz antes de preparar el commit. El script usa Python 3.9 o posterior y actualiza los enlaces de las páginas principales y de `playlist/index.html`. Incluye los HTML actualizados junto con los archivos que cambiaste.

Cada archivo local tiene una versión `?v=…` calculada a partir de su contenido. Cuando el navegador recibe el HTML actualizado, pide la nueva URL y puede reutilizar los demás recursos en caché. Para comprobar si hay versiones pendientes sin editar archivos, ejecuta `python3 scripts/versionar.py --check`.

Para reemplazar una imagen, usa un nombre nuevo o cambia su versión en todas las referencias, incluidas las variantes de `srcset` y los enlaces para ampliarla. Las imágenes nuevas con ruta propia ya tienen una URL distinta.

### Portada y navegación

- **Clientes.** La portada permite arrastrar los logos, ampliar el conjunto con dos dedos y pausar la flotación. Con el foco en la sección, las flechas desplazan el conjunto, `+` y `-` ajustan el zoom y `0` restablece la vista. Consulta la [guía de logos WebP](img/clients/README.md) para actualizar las imágenes.
- **Habilidades.** Edita `skillsData` en [js/habilidades-modern.js](js/habilidades-modern.js) para cambiar las herramientas y los porcentajes de Diseño Gráfico, Backend y Frontend.
- **Servicios.** La sección incluye los [planes de seguridad](planes.html), la [alianza Hikvision y Kemik](alianza.html) y la [galería de diseño](diseno-grafico.html). La galería también se abre desde Proyectos mediante `diseno-grafico.html#proyectos`. El botón de regreso lleva a la sección de origen.
- **Identidad visual.** [css/estilos.css](css/estilos.css) define la paleta, las fuentes locales Provicali y Arvo y los estilos de la portada. Las páginas de detalle comparten la navegación y los estilos de [css/proyecto-web.css](css/proyecto-web.css).

### Agregar un proyecto

1. Crea la ficha a partir de [proyecto-publiprim.html](proyecto-publiprim.html). Conserva la cabecera `.project-nav` con el enlace a `index.html#proyectos` a la izquierda y el logo a la derecha.
2. Guarda la portada en `img/proyectos/` en formato WebP, con versiones de 512 y 960 píxeles de ancho. Para las galerías, utiliza capturas con datos de demostración y conserva los créditos de las fotografías.
3. En `#proyectos` de [index.html](index.html), copia una tarjeta `.project-card` antes de las dos fichas anchas. Actualiza el enlace, el título, su identificador, `aria-labelledby`, el texto alternativo y las rutas de `src` y `srcset`.
4. Para una galería con selector de vistas, usa [js/galeria-proyecto.js](js/galeria-proyecto.js). El atributo `data-view` de cada `figure` proporciona el nombre del botón.

Las tarjetas normales se muestran en tres columnas desde 1051 px, en dos de 769 a 1050 px y en una hasta 768 px. La clase `.wide-project` reserva una fila completa y coloca la imagen junto al texto a partir de 769 px.

Los [materiales de clase](clases/2027/) se organizan por tema en [proyecto-docencia.html](proyecto-docencia.html). El laboratorio de [Teoría del color aplicada](clases/2027/teoria-del-color.html) aparece en «Imagen, color y vectores». Cada material tiene una contraseña propia. Guarda los originales y las contraseñas fuera del repositorio.

## Autor y uso

[Wilmer Pelicó](https://github.com/WilmerE) · [wilmere.github.io](https://wilmere.github.io/)

Este proyecto es de uso personal. Si utilizas el diseño como base para tu portafolio, da crédito al autor. Las fuentes, las marcas y las imágenes de terceros conservan sus propias condiciones de uso.
