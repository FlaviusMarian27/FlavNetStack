# FlavNetStack

Networking theory, layer by layer, on the OSI model.

An interactive site where each OSI layer, from Physical up to Application, gets its own page. Every layer lists the components and protocols found there, and each one has its own page with notes.

## Layers

| # | Layer |
|---|-------|
| 7 | Application |
| 6 | Presentation |
| 5 | Session |
| 4 | Transport |
| 3 | Network |
| 2 | Data Link |
| 1 | Physical |

## Built with

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [GSAP](https://gsap.com)

## Run locally

```bash
npm install
npm run dev
```

Then open <http://localhost:4321/FlavNetStack/>.

All layer content (names, colors, PDUs, chips) lives in `src/data/layers.ts`.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
through `.github/workflows/deploy.yml`.

## Author

Flavius-Andrei Marian · [GitHub](https://github.com/FlaviusMarian27)
