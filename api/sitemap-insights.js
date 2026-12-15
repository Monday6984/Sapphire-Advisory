import { escapeHtml, query, SITE_URL } from './_sanity.js';
import { sitemapQuery } from '../src/lib/sanity/queries.js';

/**
 * /sitemap-insights.xml (see vercel.json): every published post that isn't
 * hidden from Google. Built on request, so new posts appear without a
 * rebuild. The fixed pages, /insights included, are in the static /sitemap.xml.
 */
export async function GET() {
  let posts;
  try {
    posts = await query(sitemapQuery);
  } catch {
    return new Response('Sitemap temporarily unavailable', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': '300' },
    });
  }

  // An empty <urlset> is valid while no posts are published
  const urls = (posts || [])
    .map(
      (post) =>
        `  <url>\n    <loc>${escapeHtml(`${SITE_URL}/insights/${post.slug}`)}</loc>\n    <lastmod>${escapeHtml(post._updatedAt)}</lastmod>\n  </url>`,
    )
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400',
      },
    },
  );
}
