# Cyrus Web Design — Studio Site

Cinematic black-and-gold portfolio for Cyrus Web Design (Humacao, PR).
Vite + React + TypeScript + Tailwind, react-three-fiber gallery hero,
GSAP ScrollTrigger, Motion, bilingual EN/ES.

```bash
npm install
npm run dev       # local dev
npm run build     # production build → dist/
npm run preview   # serve the production build
```

Deploys to Netlify as-is (`netlify.toml` builds to `dist`, SPA redirect
included, contact form uses Netlify Forms).

## Where things live

- **All copy (EN + ES):** `src/content/dictionary.ts` — no strings in components.
- **Case studies:** `src/content/caseStudies.ts`. Five studies (Spar Wars,
  King of Concrete, Textura, Frankie Boxing, SOHK) are `hidden: true`
  stubs — fill in `summary`/`body`, drop 1600w+800w WebP screenshots in
  `public/work/<slug>/`, and remove the flag to publish them.
- **Hero gallery slabs:** `gallerySlabs` in the same file.
- **Design tokens:** `@theme` block in `src/index.css`.

## Fallbacks

The 3D hero renders only on ≥768px screens with WebGL and no
reduced-motion preference; everyone else gets the static stacked
gallery with the same content.

## Pending (Phase 2)

- Final domain → add absolute URLs to `public/sitemap.xml`, restore
  `hreflang` links in `index.html`, absolute `og:image`.
- Real gold logo mark (currently a typographic Fraunces "C.").
- Live URLs + screenshots for the five hidden case studies.
- Optional WhatsApp / Calendly contact channels.
