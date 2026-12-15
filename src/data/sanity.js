// Sanity project settings: the single source for the website, the Vercel
// functions in api/ and (by copy) the Studio in studio/.
//
// Pure data, no browser-only APIs: api/*.js imports this file on the server.
// The project ID and dataset are public (every browser request shows them),
// so they are safe in source. No token is used anywhere on the website: it
// reads published posts from a public dataset only.

export const SANITY_PROJECT_ID = 'mfoeubs6';
export const SANITY_DATASET = 'production';
export const SANITY_API_VERSION = '2025-02-19';
