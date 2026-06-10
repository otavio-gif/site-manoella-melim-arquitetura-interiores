# Manoella Melim — Arquitetura de Interiores

Static website for the interior-architecture studio of Manoella Melim (Florianópolis, SC).
Editorial, photography-led minimalism in the spirit of Norm Architects — Cormorant for display,
Hanken Grotesk for body, warm neutral palette, square corners, no shadows or gradients.

Built as plain HTML/CSS/JS on top of the project's design-system tokens. No build step.

## Run locally

Serve the folder with any static server (relative paths + accented filenames need HTTP, not `file://`):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Deploy by uploading the folder as-is to any static host (Netlify, Vercel, GitHub Pages, S3…).

## Pages

| File | Page |
|------|------|
| `index.html` | **Home** (landing page — full-bleed hero, editorial project rows, manifesto, philosophy band, contact CTA) |
| `home-opcao-2.html` | Alternate home kept for reference (logo-centered hero + asymmetric 12-col grid) |
| `projetos.html` | Portfolio grid with typology filter (Todos · Residencial · Comercial) |
| `repouso.html` | Project detail — **Repouso** |
| `maresia.html` | Project detail — **Maresia** |
| `quietude.html` | Project detail — **Quietude** |
| `clareira.html` | Project detail — **Clareira** |
| `mirante.html` | Project detail — **Mirante** |
| `estudio.html` | Studio / philosophy & process |
| `contato.html` | Contact (invitation, details, lean form) |
| `diario.html` | Journal index |
| `diario-artigo.html` | Journal article template |

> Project display names (Repouso, Maresia, Quietude, Clareira, Mirante) are fictional placeholders
> kept consistent across the site. All pages use clean URLs (lowercase, no accents/spaces, hyphenated);
> the per-project photo folders under `assets/projetos/` keep their original codes (`casa-sb`, `apto-pn`,
> `apto-aa`, `apto-ae2`, `sala-da`).

## Structure

```
index.html, *.html        page markup (page-specific CSS is inline in each <head>)
site.css                  shared header, footer, typography, buttons, mobile menu
site.js                   shared lean mobile-menu behaviour
projeto.css               project detail-page styles
diario.css                journal styles
_ds/.../tokens/*.css      design-system tokens (colors, typography, spacing, fonts)
assets/logos/             official logo lockups & seals (image assets — never rebuilt from type)
assets/projetos/          curated project photography (heroes + per-project galleries)
```

Fonts load from Google Fonts (`Cormorant`, `Hanken Grotesk`) via `@import` in the tokens.

## Still owner-supplied (placeholders flagged during design)

- **WhatsApp / phone** number on `contato.html` (currently a placeholder).
- **Instagram URL** and the article **share** links (left as `#` — point them at the real account).
- **Project area** — shown as *"A confirmar"* in each project's ficha técnica.
- **Gallery captions** — *"Descrição do ambiente — a preencher"* on captioned photos.
- **Journal content** — the 5 entries are coherent samples that all link to the one article template;
  replace copy, links, and imagery when real posts exist.
- **Author avatar** — the journal uses an "MM" monogram (no portrait photo was provided).
- **Contact form** is front-end only (client-side confirmation); wire a backend/endpoint to receive it.
