import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '../../data/sanity';

/**
 * Browser-side Sanity settings. Defaults come from data/sanity.js; .env can
 * override them for local work (see .env.example).
 *
 * VITE_SANITY_MOCK_HOST is for local testing only: it points both the query
 * API and the image CDN at a stand-in server. Never set it on Vercel.
 */
const env = import.meta.env;

export const sanityConfig = {
  projectId: (env.VITE_SANITY_PROJECT_ID || SANITY_PROJECT_ID).trim(),
  dataset: (env.VITE_SANITY_DATASET || SANITY_DATASET).trim(),
  apiVersion: (env.VITE_SANITY_API_VERSION || SANITY_API_VERSION).trim(),
  mockHost: (env.VITE_SANITY_MOCK_HOST || '').trim().replace(/\/+$/, ''),
};
