# Sapphire Advisory: project memory

UK data protection consultancy site for fintech and healthtech startups. Vite + React 19 + react-router 7, CSS Modules. Hosted on Vercel (project `sapphire-advisory`, team `monday-ofems-projects`), auto-deploys `main` from GitHub `Monday6984/Sapphire-Advisory`. Domain: https://sapphireadvisorygroup.co.uk

## Status (2026-12-15)
- Photos swapped to licensed Pexels photos for a UK audience (commit 5121fd5, on main). See PHOTO-SOURCES.md.
- Blog ("Insights") on branch `add-insights-blog`: committed (397aa11) and pushed 2026-12-15. Vercel preview built OK (sapphire-advisory-git-add-insights-blog-monday-ofems-projects.vercel.app, behind Vercel login). Merged to main 2026-12-15.
- **Live site is still on commit 0737724**: the photo commit 5121fd5 is on main but Vercel never built it (cause unknown, likely a missed GitHub webhook). Merging the blog branch, or a redeploy of main, will publish both.

## Decisions
- Blog CMS: **Sanity**, free plan. Project `mfoeubs6`, dataset `production` (public). Account is **in the owner's name**, not the client's (owner's choice, 2026-12-15). Can be transferred later.
- Editor lives **inside the site at `/studio`**, not at sapphire-advisory.sanity.studio. Reason: Windows Smart App Control on this machine blocks the Sanity CLI's native build tools, so `sanity deploy` can't run here. Building the editor into the site means Vercel builds it. Do not turn Smart App Control off (it can't be turned back on).
- Local Vite is held at **8.3.3** (rolldown 1.2.12) in package-lock.json because the newer rolldown binary is blocked by Smart App Control. Vercel is unaffected.
- Section name "Insights" at `/insights`. Home page gets a "Latest insights" strip only when posts exist.
- Link previews: Vercel function `api/share.js` serves bots only (rewrite in vercel.json by user agent). No prerendering.
- Sitemap: static `/sitemap.xml` + live `/sitemap-insights.xml` (function).
- Unknown URLs show a "Page not found" page (was: redirect home).
- Contact form not connected (separate job).

## Owner / client to do
- Sanity → API → CORS origins (Allow credentials ON): https://sapphireadvisorygroup.co.uk, https://www.sapphireadvisorygroup.co.uk, http://localhost:5173, https://*.vercel.app
- Invite the client to the Sanity project as Editor.
- Create the founder's Author profile once details arrive.
- Confirm categories and the Insights intro (PLACEHOLDERS.md).

## Open items
- After going live: test link previews with `curl -A LinkedInBot https://sapphireadvisorygroup.co.uk/insights/<slug>` (the preview deployment is behind Vercel login, so this could not be tested there).
- fintech.png, healthcare.png and uk-skyline.png are still AI images (fintech replacement was rejected for a watermark).
- 7 unused PNGs in src/assets/images and the merged branch `update-photos-uk-audience` can be deleted once approved.
- `npm audit`: react-router advisory (server-rendering features, not used by this SPA) and Sanity CLI dev-tool advisories. Not fixed; `--force` would install breaking versions.
