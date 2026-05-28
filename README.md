# Infinity Bread Museum

> A meditative digital companion to a real-world artisanal bread museum.  
> An endless journey through bread artistry — from grain to crust, fermentation to flame.

![preview](./images/museum-exterior.jpg)

## About

The online face of Infinity Bread Museum — built as a single-page editorial site
in the spirit of Apple's product pages: bold typography, deep dark canvas, a few
carefully animated set pieces, and lots of breathing room.

## Features

- **Hero** — bold stacked title with subtle gradient + italic serif accent on the subtitle, dimmed museum-interior backdrop with slow zoom
- **Collection** — three rotating bread showcases (sliding sourdough, flipping golden crown, flipping artisan series) with `Nº 01 · Sourdough` style museum captions
- **Lab** — six 4:3 landscape photos, each with its own colour grade (warm / cool / muted / vivid / vintage / bright) staggered by a gallery-light blink animation
- **Contact** — bordered form with mailto fallback, opening hours / location / contact info on the right
- **Scroll-reveal** — every section fades up via IntersectionObserver
- **Active-nav** — current section is highlighted in the sticky nav as you scroll
- **Mobile** — collapsible hamburger menu and adaptive layouts
- **A11y / SEO** — semantic markup, Open Graph tags, inline SVG ∞ favicon

## Tech

- Pure HTML + CSS + vanilla JS (no build step)
- Tailwind via CDN for utility resets
- Fonts: Inter (sans, 300–900) + Fraunces (serif accents)
- Hosted as static files — Vercel / GitHub Pages / Netlify all work out of the box

## Run locally

```bash
# any static server works
python3 -m http.server 3459
# then open http://localhost:3459/
```

## Deploy

### Vercel (one click)

1. Push this repo to GitHub
2. Import on [vercel.com](https://vercel.com) → Deploy (auto-detected as static)

### GitHub Pages

In repo Settings → Pages → Source = `main` / `(root)` → Save.

## License

MIT
