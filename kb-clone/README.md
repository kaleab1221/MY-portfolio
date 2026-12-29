# KB CREATIVE — Studio One-Page Website

A dark-luxury boutique design-studio one-pager for **KB Creative** (Kaleegziabher Fekede) — architecture, brand identity, 3D visualization and social-media design, Addis Ababa.

Built as a single static page with vanilla HTML/CSS/JS — no build step, no frameworks.

## Preview

```powershell
# from the repo root (atelier-portfolio)
node server.js
```

Then open **http://localhost:8000/kb-clone/**

> Note: this site lives in the `kb-clone/` subfolder so it doesn't affect the existing portfolio site at the repo root.

## Sections

| Section | ID | Canvas |
|---|---|---|
| Hero + tilted mockup collage | `#top` | Obsidian |
| Pricing Packages (3 tiers) | `#packages` | Ivory |
| Client Portfolio (16 works, filterable, lightbox) | `#showcase` | Obsidian |
| Why Us (4 hairline pillars) | `#why-us` | Ivory |
| Testimonials (3 cards) | `#testimonials` | Obsidian |
| Contact (WhatsApp/Telegram-first booking) | `#contact` | Obsidian + gold glow |
| Footer | — | Deep black |

## Features

- Fixed glass header with gold underline nav + mobile hamburger drawer
- Package selection: choosing a tier highlights the card, drops a "Selected" badge in Contact, and pre-fills the WhatsApp booking message
- Portfolio: category filters (All / Brand Identity / Architecture), lightbox with prev/next + keyboard arrows + Escape
- Copy-inquiry button with clipboard fallback
- Scroll reveal animations, card lift hovers, reduced-motion support
- Fully responsive (desktop → tablet → 360px mobile), zero horizontal overflow

## Editing

- **Projects**: edit `js/projects-data.js` (each item: title, category `arch`/`brand`, img, description). Add images to `assets/`.
- **Prices/packages**: edit the three cards in `index.html` (`#packages`).
- **Contact links**: update `WHATSAPP_NUMBER`, `TELEGRAM_URL`, `EMAIL` at the top of `js/main.js` and the channel rows in `index.html` `#contact`.
- **Colors/type**: CSS custom properties at the top of `css/styles.css`.

## Deploy (free)

- **GitHub Pages**: push this folder (or the repo) → Settings → Pages → branch `main`.
- **Vercel / Netlify**: import repo, framework preset "Other", publish directory `kb-clone` (or deploy the folder contents as the site root).

---
© 2026 KB Creative. All rights reserved.
