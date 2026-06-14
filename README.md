# Plantilla — Producto / Startup

Landing de una sola página para productos digitales, SaaS y apps: hero con
prueba social, funcionalidades, cómo funciona, precios, preguntas frecuentes y
llamados a la acción de conversión. Construida con Astro y Tailwind CSS,
optimizada para SEO y rendimiento.

Forma parte del catálogo de plantillas de **[Ferser](https://ferser.co)**.

## Stack

- [Astro](https://astro.build) 5 (salida estática)
- [Tailwind CSS](https://tailwindcss.com) 4
- Iconos [Lucide](https://lucide.dev) renderizados como SVG en tiempo de build (cero JS)

## Desarrollo

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve el build
```

## Personalización

- **`src/templates/producto/data.ts`** — marca, hero, funcionalidades, pasos,
  planes de precios, FAQ y footer. Editas ese archivo y el sitio se actualiza.
- **`astro.config.mjs`** — ajusta `site` con el dominio definitivo (afecta el
  canonical, el sitemap y las etiquetas Open Graph).
- **`public/favicon.svg`** y **`public/og.png`** — reemplázalos por los del cliente.

## Despliegue

Genera un sitio estático en `dist/`, desplegable en cualquier hosting estático
(Netlify, Vercel, Cloudflare Pages, un VPS, etc.).
