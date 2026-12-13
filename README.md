# Laura Blanco — Portfolio

Portfolio profesional y bilingüe (ES / EN) para Laura Blanco Pereiro, construido con [Astro](https://astro.build). Estático, optimizado para SEO y desplegado en GitHub Pages.

## Cómo funciona

- **Un solo proyecto, dos idiomas.** El español es el idioma por defecto en `/` y el inglés vive en `/en/`. El selector del menú cambia entre ambos sin recargar lógica: son rutas reales de Astro (i18n routing), así que cada idioma tiene su propia URL, meta tags y entrada en el sitemap.
- **Todo el contenido está en un solo fichero:** `src/i18n/content.ts`. Ahí se editan textos, experiencia, habilidades, proyectos y contacto, en ambos idiomas. El diseño está separado del contenido: no hace falta tocar HTML ni CSS para actualizar datos.
- **SEO:** meta description por idioma, `canonical`, `hreflang` (es/en), datos estructurados JSON-LD (esquema `Person`), `sitemap-index.xml` y `robots.txt`.
- **Deploy automático:** al hacer `push` a `main`, un workflow de GitHub Actions construye el sitio y lo publica en GitHub Pages.

## Estructura

```
├── public/                  # favicon.svg, robots.txt
├── src/
│   ├── components/
│   │   └── Portfolio.astro  # secciones: hero, experiencia, habilidades, proyectos, formación, contacto
│   ├── i18n/
│   │   └── content.ts       # ★ TODO el contenido (es/en)
│   ├── layouts/
│   │   └── Base.astro       # <head> SEO, cabecera con selector de idioma, pie, estilos globales
│   └── pages/
│       ├── index.astro      # español (/)
│       └── en/index.astro   # inglés (/en/)
├── astro.config.mjs         # site, base y ruteo i18n
└── .github/workflows/deploy.yml
```

## Arrancar el proyecto en local

```sh
npm install      # solo la primera vez
npm run dev      # servidor en http://localhost:4321
```

Para el servidor en segundo plano: `astro dev --background` (y `astro dev stop` para pararlo, `astro dev logs` para ver logs).

## Generar el sitio de producción

```sh
npm run build    # genera la carpeta dist/ con el sitio listo
npm run preview  # previsualiza el build en local
```

## Revisar el código

```sh
npm run lint          # oxlint: errores habituales en JS/TS y en los scripts de los .astro
npm run check         # astro check: tipos (por ejemplo, un texto que existe en un idioma y falta en el otro)
npm run format        # oxfmt: da formato a todo
npm run format:check  # comprueba el formato sin cambiar nada
```

Los tres (lint, formato y tipos) se ejecutan en cada pull request antes de compilar.

## Cómo editar el contenido

Abre `src/i18n/content.ts`. Cada campo existe en `es` y en `en`; edita los textos y guarda. El resto se actualiza solo. Para cambiar los enlaces de LinkedIn/GitHub o el email, se editan las constantes de arriba del fichero (`site.email`, `site.linkedin`, `site.github`).

Para cambiar colores o tipografía: las variables CSS están al principio del bloque `<style is:global>` en `src/layouts/Base.astro` (`--accent`, `--bg`, etc.).

## Logo, favicons y tarjetas para redes

Todo sale de `scripts/brand/generate.py`, que convierte el texto en trazos con las fuentes de la web (Fraunces y Karla), así que se ve igual en cualquier dispositivo. Genera en `public/`:

- `favicon.svg`, `favicon.ico` (16/32/48), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (los usa `site.webmanifest`)
- `og-es.png` y `og-en.png`: tarjetas de 1200×630 para LinkedIn, X/Twitter, WhatsApp… (cada idioma usa la suya)

Si cambia el cargo o la frase de la tarjeta, edita `CARDS` en el script y regenera:

```bash
npm run build
python3 -m venv .venv-brand && .venv-brand/bin/pip install fonttools brotli uharfbuzz
.venv-brand/bin/python scripts/brand/generate.py
```

## Deploy a GitHub Pages

1. En GitHub, ve a **Settings → Pages → Build and deployment**, elige *Source: GitHub Actions*.
2. El workflow ya está en `.github/workflows/deploy.yml` y se ejecuta solo con cada `push` a `main`.
3. El sitio queda en: `https://laurablancopereiro.com` (dominio propio, configurado en **Settings → Pages → Custom domain**; el DNS está en Cloudflare).

> El repositorio debe ser **público** para que GitHub Pages sirva el sitio. Cuando estés lista para hacerlo público, comprueba antes que `Profile.pdf` sigue ignorado (`.gitignore`).
