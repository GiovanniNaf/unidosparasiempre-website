# CLAUDE.md

Sitio web de **Unidos Para Siempre (UPS)**, centro de rehabilitación de adicciones en Ocozocoautla de Espinosa, Chiapas.
Reemplaza al sitio de Wix en unidosparasiempre.org.
Todo el contenido visible está en **español**; mantén ese idioma (con acentos correctos) en textos nuevos.

## Comandos

```bash
npm run dev     # servidor de desarrollo en http://localhost:3000
npm run build   # build de producción (todas las páginas son estáticas / SSG)
npm run start   # sirve el build
npm run lint    # ESLint (eslint . con next/core-web-vitals)
```

No hay tests. Antes de terminar un cambio, verifica con `npm run lint` y `npm run build`.

> `lint` usa `eslint .` directamente porque `next lint` en Next 15.1 falla con
> "Cannot serialize key 'parse' in parser".

## Stack

- Next.js 15 (15.1.12) con **Pages Router** (`pages/`). No hay App Router: no crees `app/`.
- React 19, JavaScript (sin TypeScript).
- Tailwind CSS 3 (`tailwind.config.js`, `postcss.config.js`). No hay plugin `@tailwindcss/typography`.
- Alias de imports: `@/` = raíz del proyecto (`jsconfig.json`). Úsalo en imports nuevos.
- Íconos: SVG propios en `components/ui/Icons.js`. `framer-motion`, `gray-matter` y `lucide-react` están instalados pero **no se usan**.

## Estructura

```
pages/
  _app.js              # importa styles/globals.css y define <title>/description por defecto
  _document.js         # <html lang="es">
  index.js             # Home: compone las secciones de components/ dentro de <Layout>
  Blog/index.js        # listado del blog
  Blog/[slug].js       # artículo (lee content/blog/<slug>.html)
  Tests/[slug].js      # test interactivo (datos en data/tests.js)
components/
  ui/                  # piezas reutilizables (ver "Sistema de diseño")
  Layout.js            # Header + <main> + Footer; úsalo en toda página nueva
  Header.js            # franja de urgencias + navegación (anclas /#seccion)
  BlogCard.js          # tarjeta de artículo (listado y "Otros artículos")
  <Sección>.js         # una sección de la Home por archivo
content/blog/*.html    # artículos: frontmatter YAML + HTML
lib/blog.js            # lee content/blog con gray-matter (solo en getStaticProps)
data/
  site.js              # teléfonos, WhatsApp, dirección, mapa, Facebook, años de servicio
  tests.js             # preguntas, opciones, puntajes e interpretación de los tests
styles/globals.css     # fuente Urbanist, directivas de Tailwind, colores base
public/images/
  equipo/*.webp        # fotos del equipo: recortes con fondo TRANSPARENTE, 800px de ancho
  blog/<slug>/*.webp   # imágenes de cada artículo
  BANNER.jpg           # hero (fachada) · hero-bg.jpg: foto del XXIV aniversario (galería)
```

Orden de la Home (`pages/index.js`), con su `id` de ancla:
`Hero` (#inicio) → `AcercaDe` (#acerca, incluye la tarjeta de cifras) → `TiposdeIngreso` (#ingreso) → `Services` (#servicios) → `Intervencion` (#intervencion) → `ModOnline` (#online) → `Team` (#equipo) → `FraseCTA` → `Tests` (#tests) → `ConoceMas` (#blog, 3 artículos recientes vía `getStaticProps` de `pages/index.js`) → `WhatsHappening` (#videos) → `Galeria` (#galeria) → `Contacto` (#contacto, con mapa).
`Testimonials.js` existe pero no se usa (no hay testimonios reales).

## Datos de contacto

**Nunca escribas teléfonos, dirección ni enlaces de WhatsApp a mano en un componente**: impórtalos de `data/site.js` (`site.phoneHref`, `site.whatsappHref`, `site.mapsEmbed`…).

- El nombre se escribe **sin "A.C."** (`site.name`).
- El mapa y "Cómo llegar" usan el pin exacto `site.coords` de la ficha de Google Maps del centro.
- La terapia en línea es una tarjeta promocional de **Traxenda** (`components/ModOnline.js`, enlaces en `site.traxenda`) dentro de una sección azul normal (tone 900), sin fotos. Esa tarjeta es lo único con la identidad de Traxenda (índigo `#120a33`/`#2e1a8a`, violeta `#754cff`→`#9a78ff`, lilas `#d9d2f5`/`#c4b5ff`); no uses esos colores en el resto del sitio.

## Sistema de diseño (respetarlo)

Tarjeta "blanca con acento", en `components/ui/`:

- `Card.js` → `Card` (blanca, `rounded-2xl`, `border-t-4 border-green-500`, `shadow-md` → `hover:shadow-xl hover:-translate-y-1`), `CardIcon` (círculo `bg-blue-50 text-blue-600`), `CardTitle` (incluye la barra azul `CardBar`), `CardText`, `CardLink` (elige `<Link>`, `tel:` o externo con `target="_blank"`).
- `Section.js` → `Section` (`tone` 900/800/700 = `bg-blue-*`, contenedor `max-w-7xl px-6`, `py-24`) y `SectionHeading` (`title` en blanco + `accent` en `text-green-400`, `subtitle`, `eyebrow`).
- `ButtonLink.js` → CTA `variant="green"` (verde → amarillo en hover) o `"yellow"` (amarillo → verde), texto negro, mínimo 44px de alto.
- `Icons.js` → íconos de trazo 24×24 (`currentColor`).
- `Motion.js` → animaciones con framer-motion: `Reveal` (un bloque aparece subiendo al entrar en pantalla) y `Stagger` (los hijos de una cuadrícula aparecen en cascada; envuelve cada hijo en un `div` con `h-full`, por eso las tarjetas llevan `h-full`). `SectionHeading` ya usa `Reveal`. Toda sección nueva: título con `SectionHeading` y cuadrícula con `Stagger`.
- Animación: `MotionConfig reducedMotion="user"` en `_app.js` respeta "reducir movimiento" del sistema. La primera carga no se anima (rendimiento); el fundido solo aplica al navegar entre páginas.

Header: fijo arriba (`sticky`, 80px de alto) con el logo (`Logo` en `Header.js`, `public/images/logo-ups.webp`) dentro de una insignia blanca, porque sus letras son azul marino. Por la altura del header, las secciones usan `scroll-mt-24` y la barra de progreso de los tests `top-20`.

Paleta: secciones alternando `bg-blue-900` / `bg-blue-800`; header `bg-blue-700`; footer `bg-blue-600`; acentos `green-400/500`, `yellow-400`; texto en tarjetas `gray-800` / `gray-600`; enlaces `blue-600` → `blue-700`. Fuente **Urbanist**. No introduzcas colores nuevos.

Nuevas secciones: usa `Section` + `SectionHeading` + `Card`, nunca estilos de tarjeta sueltos.

## Convenciones

- Enlaces internos con `next/link`; externos con `target="_blank" rel="noopener noreferrer"` (`CardLink`/`ButtonLink` ya lo hacen).
- Los datos de cada sección son arrays dentro del propio componente; para editar contenido, edita ese array.
- Las URLs distinguen mayúsculas: `/Blog` y `/Tests`.
- Imágenes con `<img loading="lazy">` (no `next/image`), con `eslint-disable-next-line` donde aplica.
- Fotos nuevas del equipo: recorte sin fondo (PNG/WebP transparente), redimensionado a ~800px de ancho y en WebP. Nunca con fondo negro: se muestran sobre `from-blue-50 to-blue-100`.

## Blog

- Contenido migrado de Wix (6 artículos de Armando Pino Camacho, 6 de julio de 2022).
- Nuevo artículo: crea `content/blog/<slug>.html` (slug en ASCII, sin acentos) con este frontmatter y debajo HTML simple (`<p>`, `<h2>`, `<ul>`, `<blockquote>`, `<img>`), **sin clases**:
  ```
  ---
  title: "Título"
  excerpt: "Resumen de 1–2 líneas"
  date: "2026-01-31"
  author: "Nombre"
  readTime: "3 min"
  category: "Adicciones"
  image: "/images/blog/<slug>/1.webp"
  ---
  ```
- Los estilos de lectura viven en `styles/globals.css` (`.post-content`). Imágenes en `public/images/blog/<slug>/`, en WebP de ≤1200px.
- Las imágenes originales de Wix son pequeñas (muchas de ~270px): dentro del artículo se muestran a su tamaño real (nunca estiradas) y el encabezado del artículo no usa foto. La portada (`image`) debe ser de al menos ~600px de ancho; en las tarjetas lleva un duotono azul que recupera el color en hover.
- `featured: true` en el frontmatter muestra ese artículo como destacado (tarjeta horizontal) en `/Blog`.

## Tests

- `data/tests.js`: cada test tiene `options` (etiqueta + puntaje), `questions`, `results` (rangos `min`/`max` → texto) y `alertQuestion`.
- Las respuestas viven solo en el estado de React: no se guardan ni se envían. Mantenlo así.
- `alertQuestion` (pregunta 36 de codependencia, sobre suicidio): si se responde con puntaje > 0 aparece un aviso con la Línea de la Vida (800 911 2000), el 911 y la línea de ayuda del centro. No lo quites.
- Hay 3 tests: personalidad adictiva (con `recommendations`), consumo de drogas y codependencia. La tarjeta de la portada se genera desde `data/tests.js`.

## Redirecciones

`next.config.mjs` redirige las URLs viejas de Wix (`/post/...`) a las nuevas. Las redirecciones de Next.js no distinguen mayúsculas: no agregues `/blog` → `/Blog` (bucle infinito).

## Pendientes conocidos

- **Test de codependencia**: el sitio original no trae tabla de interpretación del puntaje (`results: null`); solo se muestra el puntaje y una recomendación general.
- **Video "Día de Muertos"**: el archivo de Google Drive ya no existe; está comentado en `WhatsHappening.js`.
- **Galería**: solo 2 fotos reales; agregar más en `public/images/galeria/` y en el array de `Galeria.js`.
- Las fotos originales `public/images/FOTO_*.png` (~5 MB c/u, fondo negro) ya no se usan; no las subas al repositorio.
