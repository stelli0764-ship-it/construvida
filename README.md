# IPS Construvida

Demo estática en español para Bucaramanga. Requiere Node.js 20 o posterior. No requiere instalar paquetes.

```sh
npm test
python -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Abre [la demo local](http://localhost:4173). El comando de prueba genera las páginas y verifica enlaces internos, recursos y metadatos.

## Publicación

Importa el repositorio en Vercel. `vercel.json` define el comando de compilación y la carpeta de salida. Los enlaces canónicos, las imágenes sociales y el sitemap usan `VERCEL_PROJECT_PRODUCTION_URL`. Define `SITE_URL` con el dominio público completo, incluido https, cuando esté disponible. Vuelve a compilar tras cambiarlo.

## Edición

- `build.mjs` contiene los datos, las páginas y las plantillas. Edita el contenido aquí y ejecuta `npm test`. La carpeta generada `dist` se excluye de Git.
- `public/site.js` controla el menú, el carrusel, las citas, los filtros y el asistente local. No hay almacenamiento de conversaciones, reservas, pagos ni envío de formularios.
- `public/site.css` contiene estilos y puntos de quiebre. Manrope para títulos e Inter para texto y controles se sirven localmente. Sus licencias están en `public/OFL.txt` y `public/OFL-Inter.txt`.

## Antes de la publicación definitiva

Validar con la IPS los canales, horarios, redes sociales, habilitación, contenidos clínicos, privacidad y catálogo. Sustituir las fotos ilustrativas por material autorizado de la institución. La portada y la imagen de vendaje se generaron para esta demo. El logo vectorial corresponde a la opción 2 del mini manual de marca de Constructores de Vida & Salud IPS. Las otras imágenes y los datos institucionales provienen de la [web de referencia](https://construvida-3gu5vkct.manus.space/) y su portafolio. Los botones de cita abren el teléfono o WhatsApp. La confirmación depende de la IPS.
