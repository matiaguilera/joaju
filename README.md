# Joaju

Sitio web de Joaju, el programa de voluntariado de los colaboradores de Datapar. Es un sitio estático hecho con [Astro](https://astro.build/) y [Tailwind CSS](https://tailwindcss.com/), publicado en Cloudflare Workers: [joaju.info](https://joaju.info/).

## Cómo empezar

Necesitás Node.js 18.20.8, 20.3 o superior de la rama 20, o 22 en adelante.

```bash
git clone https://github.com/matiaguilera/joaju.git
cd joaju
npm install
npm run dev
```

El sitio queda en `http://localhost:4321`.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Levanta el servidor de desarrollo |
| `npm run build` | Genera el sitio final en `dist/` |
| `npm run preview` | Muestra el sitio ya generado |

## Estructura

| Ruta | Contenido |
| --- | --- |
| `src/pages/index.astro` | Portada: textos, equipo, historia y frases |
| `src/pages/actividades/` | Listado por año y página de cada actividad |
| `src/pages/donaciones.astro` | Formulario de contacto y donaciones |
| `src/data/activities.ts` | Datos de las actividades |
| `src/data/nav.ts` | Menú de navegación |
| `src/layouts/` y `src/components/` | Plantilla general, encabezado, pie de página y piezas reutilizables |
| `src/styles/global.css` | Colores, tipografías y animaciones |
| `public/` | Logo y fotos |

## Cambios frecuentes

| Tarea | Dónde |
| --- | --- |
| Agregar una actividad | Nuevo elemento en `activities`, en `src/data/activities.ts` |
| Agregar fotos a una actividad | Imágenes en `public/` y sus rutas en `heroImage` (principal) o `gallery` (galería) |
| Agregar un año | `activityYears`, en `src/data/activities.ts` |
| Cambiar miembros del comité | Lista `committee` en `src/pages/index.astro` y foto en `public/miembros/` |
| Cambiar el correo que recibe los mensajes | `action` en `src/pages/donaciones.astro` y contacto en `src/components/SiteFooter.astro` |

## Formulario

El formulario usa [FormSubmit](https://formsubmit.co/), que reenvía cada mensaje por correo. Se configura con los campos ocultos de `src/pages/donaciones.astro`:

| Campo | Función |
| --- | --- |
| `_subject` | Asunto del correo |
| `_template` | Formato del correo |
| `_next` | Página a la que vuelve la persona después de enviar |
| `_honey` | Trampa contra mensajes automáticos |

## Publicación

Cada push a `main` compila y publica el sitio en Cloudflare Workers.

## Licencia

El código se distribuye bajo la [licencia MIT](LICENSE).

El logo, la identidad visual, las fotos y los textos de Joaju no están incluidos en esa licencia y no pueden reutilizarse sin autorización. Las fotos muestran a personas reales, incluidos niños y niñas.

Astro, Tailwind CSS y Vite también usan la licencia MIT. Las tipografías Baloo 2 y Nunito usan la [SIL Open Font License](https://openfontlicense.org/).
