# Sapphire Advisory

Website for Sapphire Advisory, a UK data protection and information governance consultancy for fintech and healthtech startups and scaleups, and for businesses expanding into the UK.

## Tech stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) (browser history routing, clean URLs)
- [Lucide React](https://lucide.dev/) for interface icons
- [vite-imagetools](https://github.com/JonasKruckenberg/imagetools) for build-time image resizing and WebP conversion
- CSS Modules plus a global design-token stylesheet (`src/index.css`)
- Brand typefaces: Aloevera (headings, self-hosted) and Plus Jakarta Sans (body, Google Fonts)

## Getting started

Requires Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

## Environment variables

No environment variables are required for a normal production build. Never commit `.env` files; `.env.example` documents the available variables.

| Variable | Purpose |
| --- | --- |
| `VITE_SITE_URL` | Optional. Overrides the site URL used for canonical URLs, `og:url`, structured data, `robots.txt` and `sitemap.xml`. Defaults to the production domain `https://sapphireadvisorygroup.co.uk` (set in `src/data/seo.js`). Use only for non-production builds, such as a staging preview. |
| `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `VITE_SANITY_API_VERSION` | Optional. Override the Sanity settings in `src/data/sanity.js` (project `mfoeubs6`, dataset `production`). |
| `VITE_SANITY_MOCK_HOST` | Local testing only. Points post queries and images at a stand-in server. Never set it on Vercel. |

## Project structure

```
src/
  assets/images/   Source photography + index.js (imports, alt text, crops)
  components/
    common/        Small reusable pieces (Button, Logo, Seo, SectionHeading, …)
    layout/        Header, Footer, PageHeader, Section, ScrollToTop
    sections/      Page sections (hero, explorer, accordion, form, …)
  data/            All website copy and SEO metadata, one file per page/topic
  lib/             Non-visual helpers (site URL, enquiry delivery stub, sanity/ for posts)
  pages/           One component per route
api/               Vercel functions: link previews and the posts sitemap (see Insights)
studio/            Sanity editor config and post schemas (served at /studio)
public/            Static files served as-is (favicon, Apple touch icon)
brand/             Client brand source files - local only, git-ignored
```

The `brand/` folder holds the client's original logo files, the licensed Aloevera `.otf` fonts and the brand guide PDF. It is deliberately **not committed**: commercial font licences generally do not allow publishing the source font files, and the PDF exceeds GitHub's 100 MB limit. The site uses its own derived assets instead (vector logo artwork in `src/components/common/logoArtwork.js`, `.woff2` fonts in `src/assets/fonts/`). Get the originals from the project owner if you need them.

Website copy lives in `src/data/`, so text changes rarely require touching components. Bracketed text such as `[Founder name]` or `[Privacy Notice]` is an intentional client placeholder awaiting confirmed details.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/services` | Services (situations deep-link as `/services#ongoing`, `#compliant`, …) |
| `/who-we-help` | Who we help (`#fintech`, `#healthtech`, `#uk`) |
| `/training` | Training |
| `/faqs` | FAQs |
| `/contact` | Contact |
| `/insights` | Insights (blog) list |
| `/insights/:slug` | One post |
| `/studio` | The editor, for the client (not linked from the site, hidden from search) |

Unknown paths show a "Page not found" page (marked `noindex`).

## Deployment

This is a single-page application using clean URLs (`/about`, not `#/about`). **The host must serve `index.html` for any path that is not a real file**, otherwise refreshing or directly visiting `/about` returns a 404. For example:

- **Netlify:** add `public/_redirects` containing `/*  /index.html  200`
- **Vercel:** done in `vercel.json` (the site is hosted on Vercel)
- **Apache / Nginx / others:** configure an equivalent fallback to `index.html`

The production domain is **https://sapphireadvisorygroup.co.uk**. The build generates `robots.txt` and `sitemap.xml` for it automatically. Configure the host so `www.sapphireadvisorygroup.co.uk` and `http://` both redirect to that address, so there is only one canonical version of each page.

## Insights (blog)

Posts are written in **Sanity** and read by the site from Sanity's public API, so a published post appears on the site within about a minute with no rebuild.

- **Editor:** `/studio` on the live site (e.g. https://sapphireadvisorygroup.co.uk/studio). Editors sign in with their Sanity account. The editor is part of this site's build (`src/pages/Studio.jsx`, config in `studio/`), loaded only on that page. It is not deployed with `sanity deploy`: on Windows machines with Smart App Control, the Sanity CLI's build tools are blocked.
- **Project:** Sanity project `mfoeubs6`, dataset `production` (public: published posts are readable by anyone, drafts are not). No token is used anywhere on the site.
- **Who can edit:** invite people at sanity.io/manage → project → Members.
- **CORS:** every address the site or editor runs on must be allowed at sanity.io/manage → project → API → CORS origins, with "Allow credentials" ticked (needed by the editor): `https://sapphireadvisorygroup.co.uk`, `https://www.sapphireadvisorygroup.co.uk`, `http://localhost:5173`, and `https://*.vercel.app` for preview deployments.
- **Schema:** `studio/schemaTypes/` (`post`, `author`). Categories are listed twice, in `studio/schemaTypes/categories.ts` and `src/data/insightCategories.js`; keep them in step.
- **Queries:** all GROQ lives in `src/lib/sanity/queries.js`. Only posts with a publish date that has arrived are shown.
- **Link previews:** LinkedIn, WhatsApp, Facebook, X and Slack don't run JavaScript. `vercel.json` sends those bots (by user agent) on `/insights/:slug` to `api/share.js`, which returns the post's own title, description and 1200×630 image. Everyone else gets the normal site.
- **Sitemap:** fixed pages are in the build's `/sitemap.xml`; posts are in `/sitemap-insights.xml`, served live by `api/sitemap-insights.js`. Both are listed in `robots.txt`. Posts with "Hide from Google" on are left out.

To test the Insights pages locally with sample posts, run a stand-in server and start Vite with `VITE_SANITY_MOCK_HOST=http://localhost:4545`. Against the real project, plain `npm run dev` works once `http://localhost:5173` is an allowed CORS origin.

## Contact form

The form validates input in the browser but is **not yet connected to an email service**. Submissions show a notice instead of being sent. To connect it, implement `sendEnquiry()` in `src/lib/sendEnquiry.js`.
