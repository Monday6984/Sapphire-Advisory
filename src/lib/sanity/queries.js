/**
 * Every GROQ query the site uses. Components never write GROQ.
 * Pure strings: also imported by the Vercel functions in api/.
 *
 * `published`: a post with a slug and a publish date that has arrived.
 * Drafts are excluded twice: the API is asked for the "published"
 * perspective, and draft ids are filtered out here as well.
 */
const published = `_type == "post" && defined(slug.current) && defined(publishedAt) && publishedAt <= now() && !(_id in path("drafts.**"))`;

/** Fields for cards and lists. Reading time assumes 200 words a minute. */
const cardFields = `
  _id,
  title,
  "slug": slug.current,
  category,
  publishedAt,
  excerpt,
  "image": featuredImage{ asset, hotspot, crop, alt },
  "readingMinutes": round(length(string::split(pt::text(body), " ")) / 200)
`;

/** The /insights list, newest first. */
export const insightsListQuery = `*[${published}] | order(publishedAt desc)[0...60]{ ${cardFields} }`;

/** Home page strip: the three newest. */
export const latestInsightsQuery = `*[${published}] | order(publishedAt desc)[0...3]{ ${cardFields} }`;

/** One full post, plus up to three others (same category first). */
export const insightBySlugQuery = `*[${published} && slug.current == $slug][0]{
  ${cardFields},
  _updatedAt,
  body[]{
    ...,
    _type == "image" => { _type, _key, asset, hotspot, crop, alt, caption }
  },
  "author": author->{ name, role, bio, "photo": photo{ asset, hotspot, crop } },
  seoTitle,
  seoDescription,
  noIndex,
  "socialImage": socialImage{ asset, hotspot, crop },
  "related": *[${published} && slug.current != ^.slug.current]
    | order((category == ^.category) desc, publishedAt desc)[0...3]{ ${cardFields} }
}`;

/** Link previews (api/share.js): only what the meta tags need. */
export const shareQuery = `*[${published} && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  _updatedAt,
  seoTitle,
  seoDescription,
  "image": coalesce(socialImage, featuredImage){ asset, hotspot, crop },
  "imageAlt": featuredImage.alt,
  "author": author->name
}`;

/** Sitemap (api/sitemap-insights.js): indexable posts only. */
export const sitemapQuery = `*[${published} && noIndex != true] | order(publishedAt desc){
  "slug": slug.current,
  _updatedAt
}`;
