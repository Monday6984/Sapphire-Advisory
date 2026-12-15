/**
 * Builds a GROQ query URL for Sanity's HTTP API. Shared by the website and
 * the Vercel functions, so it uses no browser-only APIs.
 *
 * Reads go to the API CDN (apicdn) with the "published" perspective: drafts
 * are never returned, and no token is sent.
 */
export function buildQueryUrl({ projectId, dataset, apiVersion, host }, query, params = {}) {
  const base = host || `https://${projectId}.apicdn.sanity.io`;
  const url = new URL(`${base}/v${apiVersion}/data/query/${dataset}`);

  url.searchParams.set('query', query);
  url.searchParams.set('perspective', 'published');
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(`$${key}`, JSON.stringify(value));
  });

  return url.toString();
}
