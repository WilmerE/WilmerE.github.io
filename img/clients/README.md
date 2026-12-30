# Logos de clientes

La portada usa el [logo vectorial de VConnection](client-7.svg) y las versiones WebP de `web/` para los demás clientes. Los PNG y JPG originales quedan disponibles para generar otras resoluciones.

El [isotipo de Soluciones Empresariales](web/solucemsa.webp) identifica la colaboración de 2020 a 2023. Se guardó una copia local del [ícono oficial](https://solucemsa.com/wp-content/uploads/2021/07/cropped-favicon-270x270.png) en WebP sin pérdida, con transparencia y 270 × 270 píxeles.

## Sustituir un logo

1. Guarda el original en `img/clients/`. Conserva la transparencia si el diseño la utiliza.
2. Desde esta carpeta, genera dos versiones con `cwebp`. Por ejemplo, para Publiprim, ejecuta los siguientes comandos.

   ```sh
   cwebp -q 81 -alpha_q 75 -m 6 -resize 0 256 publiprim.png -o web/publiprim-small.webp
   cwebp -q 81 -alpha_q 75 -m 6 -resize 0 480 publiprim.png -o web/publiprim.webp
   ```

3. En la sección `#clientes` de `index.html`, revisa el enlace, el título, el texto alternativo y las rutas de `src` y `srcset`. Los números con sufijo `w` indican el ancho real de cada archivo. En un logo rectangular puede diferir de la altura indicada en el comando.
4. Ajusta el color de fondo y el tamaño del logo en su regla `.client-…` de `css/estilos.css`. Comprueba el resultado con fondo claro u oscuro según los colores de la marca y verifica la distribución en móvil y escritorio.
