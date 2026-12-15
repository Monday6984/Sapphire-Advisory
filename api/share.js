import { escapeHtml, query, shareImageUrl, SITE_NAME, SITE_URL } from './_sanity.js';
import { shareQuery } from '../src/lib/sanity/queries.js';

/**
 * Link previews for insight posts.
 *
 * LinkedIn, WhatsApp, Facebook, X and Slack read a page's tags without
 * running JavaScript, so the app's per-post tags never reach them.
 * vercel.json sends ONLY those preview bots (matched by user agent) here,
 * and this returns a small page with the post's own title, description and
 * image. People, and Google (which runs JavaScript), get the normal site.
 */

const SLUG = /^[a-z0-9][a-z0-9-]{0,200}$/;

function page({ status = 200, title, description, url, image, imageAlt, type = 'website', published, modified, heading, text }) {
  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    description && `<meta name="description" content="${escapeHtml(description)}">`,
    `<link rel="canonical" href="${escapeHtml(url)}">`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    description && `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:url" content="${escapeHtml(url)}">`,
    `<meta property="og:locale" content="en_GB">`,
    image && `<meta property="og:image" content="${escapeHtml(image)}">`,
    image && `<meta property="og:image:width" content="1200">`,
    image && `<meta property="og:image:height" content="630">`,
    image && imageAlt && `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}">`,
    published && `<meta property="article:published_time" content="${escapeHtml(published)}">`,
    modified && `<meta property="article:modified_time" content="${escapeHtml(modified)}">`,
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">`,
    `<meta name="twitter:title" content="${escapeHtml(title)}">`,
    description && `<meta name="twitter:description" content="${escapeHtml(description)}">`,
    image && `<meta name="twitter:image" content="${escapeHtml(image)}">`,
  ].filter(Boolean);

  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${tags.join('\n')}
</head>
<body>
<main>
<h1>${escapeHtml(heading || title)}</h1>
${text ? `<p>${escapeHtml(text)}</p>` : ''}
<p><a href="${escapeHtml(url)}">Read on ${escapeHtml(SITE_NAME)}</a></p>
</main>
</body>
</html>
`;

  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      // Cached at Vercel's edge for 5 minutes; edits show up after that
      'Cache-Control': status === 200 ? 'public, s-maxage=300, stale-while-revalidate=86400' : 'public, s-maxage=60',
    },
  });
}

const listing = {
  title: `Insights | ${SITE_NAME}`,
  description: 'Plain-English articles on UK GDPR and data protection for fintech and healthtech startups and scaleups.',
  url: `${SITE_URL}/insights`,
};

export async function GET(request) {
  const slug = new URL(request.url).searchParams.get('slug') || '';
  if (!SLUG.test(slug)) return page({ ...listing, status: 404 });

  let post;
  try {
    post = await query(shareQuery, { slug });
  } catch {
    // Sanity unreachable: give the generic Insights preview, cached briefly
    return page({ ...listing, status: 503 });
  }

  if (!post) return page({ ...listing, status: 404 });

  const description = post.seoDescription || post.excerpt;

  return page({
    title: post.seoTitle || `${post.title} | ${SITE_NAME}`,
    heading: post.title,
    text: description,
    description,
    url: `${SITE_URL}/insights/${post.slug}`,
    image: shareImageUrl(post.image),
    imageAlt: post.imageAlt,
    type: 'article',
    published: post.publishedAt,
    modified: post._updatedAt,
  });
}
