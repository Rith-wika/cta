# Columbus Telangana Association – website

Multi-page React site for the Columbus Telangana Association (CTA). Built with **React 19**, **Vite**, **Tailwind CSS v4**, **React Router** and **Framer Motion**.

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # lint + production build (run before every release)
npm run preview    # serve the production build locally
```

Requires Node 20 or newer.

## Project structure

```
src/
  App.jsx               routes (all pages except Home are lazy-loaded), skip link, error boundary
  components/           Header, Footer, home sections, shared layout, motion helpers
  pages/                About, Team (leadership), Benefits, Membership, Sponsors, Events, Misc
  data/                 all site content (see below)
public/
  img/ people/ sponsors/ events/   optimised images
  robots.txt  _redirects            SEO + SPA fallback (Netlify)
vercel.json                         SPA fallback + cache headers (Vercel)
```

## Updating content

All text, people, sponsors and events live in `src/data/` – no component edits needed:

| File | Contains |
|---|---|
| `site.js` | menu, social links, hero slides, presidents, **events**, vision/mission, goals, member benefits, contact details |
| `people.js` | executive committee, advisory board, trustees, past presidents |
| `sponsorTiers.js` | sponsors page (by tier) |
| `allSponsors.js` | logo ticker on the home page |

To add an event, append an object to `events` in `site.js` (it gets a list card, a home-page row and its own page `/events/<slug>` automatically). Put images under `public/` and keep them small (photos ≤ 1000 px wide, JPEG quality ~80).

Page titles and descriptions for SEO are in `src/components/PageMeta.jsx`.

## Deployment

It is a static single-page app: `npm run build` produces `dist/`.

* **Netlify** – publish `dist`; `public/_redirects` handles client-side routes.
* **Vercel** – framework preset *Vite*; `vercel.json` handles routes and caching.
* **Any static host / nginx** – serve `dist/` and fall back to `/index.html` for unknown paths.

Assets under `/assets/` are content-hashed and can be cached forever.

## Known limitations

* **No backend yet.** The Membership, Contact, Subscribe and Login forms validate input but do **not** submit anywhere (each shows a notice saying so). No payment is processed. Connect them to an API/email service before launch.
* Content was imported from ctaohio.org; events are dated 2026 and will need refreshing.
* The Gallery page shows a few images; full albums link out to SmugMug.
