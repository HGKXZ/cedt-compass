# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run build` / `npm run start`: production build and serve
- `npm run lint`: ESLint (flat config, `eslint-config-next/core-web-vitals`); single file: `npx eslint src/components/Header.jsx`

No test framework is configured.

## Architecture

CEDT Compass is a single-page, bilingual (Thai/English) link directory for the websites of the CEDT program at Chulalongkorn University. It uses the Next.js 16 App Router, React 19 and Tailwind v4, in plain JavaScript (no TypeScript). There is no backend or data fetching. `@/*` maps to `src/*`.

**Rendering and state.** `src/app/page.js` is a server component that emits JSON-LD and renders `CompassPage`, the client boundary (`'use client'`). `CompassPage` holds the only state, `lang` (default `"th"`) and `theme` (default `"light"`), and passes both down as props. There is no context. Both values persist in cookies (`src/lib/preferences.js`): the server reads them in `page.js` and `layout.js` and passes the initial values down, so server and client HTML match. This makes `/` dynamically rendered. The system preference is not read.

**Content.** `src/components/data.js` holds everything displayed:
- `links`: one entry per site. `name` and `desc` are `{ en, th }` objects, and `name.en` is the React key, so it must be unique within a category.
- `categoryStyle`: icon, colors and label for each category.
- `copy`: page text by language.

To add a link, append to `links`. To add a category, add it to `categoryStyle` **and** to `CATEGORY_ORDER` in `CompassPage.jsx`; links in a category missing from `CATEGORY_ORDER` are silently not rendered.

**Theming.** Colors come from `getTokens(theme)` in `src/components/tokens.js` and are applied with inline `style`. Tailwind classes handle layout and spacing only. Do not use Tailwind `dark:` variants: they follow the OS preference, not the in-app toggle. Token names describe roles in the light palette, so `navy` (primary text) is a light color in the dark theme. The CSS variables in `globals.css` are create-next-app leftovers that also follow the OS preference.

**Style.** Warm flat bakery: cream, navy and brass, flat cards with round corners and no shadows, and a faint croissant pattern (`CroissantPattern.jsx`) behind the content. One font, IBM Plex Sans Thai, is loaded in `layout.js` through `next/font`, which self-hosts it, so the CSP needs no change. The build needs network access to fetch it.

**Snow.** `Snow.jsx` runs every year from 25 December 00:00 to 1 January 23:59, Bangkok time. To preview it on any date, open `/?snow` on the dev server; production ignores the parameter.

**SEO.** `SITE_URL` in `src/lib/site.js` feeds the metadata, JSON-LD, robots and sitemap. The Thai meta description in `src/app/layout.js` appears twice, in `metadata.description` and `metadata.openGraph.description`; keep them in sync. `data-nosnippet` in `Header.jsx` and around the card sections in `CompassPage.jsx` deliberately keeps page text out of search snippets, so Google prefers the meta description. `public/google*.html` is the Google Search Console verification file; do not delete it.

**Security headers.** `next.config.mjs` sets a strict CSP on every route. Scripts, styles, fonts, images and `fetch` calls are limited to `'self'` (plus inline scripts/styles and `data:`/`blob:` images), so any third-party asset, analytics script or external API needs a CSP change there.

- Next.js 16: check docs in node_modules/next/dist/docs/ before using Next APIs.
- JavaScript only, no TypeScript.
- Links and UI text live in src/components/data.js. Always give both `th` and `en`.
- Colors come from src/components/tokens.js.
- next.config.mjs has a strict CSP: no external scripts, fonts, images or fetch without updating it.
- After changes, run `npm run lint` and `npm run build`.