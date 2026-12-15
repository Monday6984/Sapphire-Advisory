// Shared server-side helpers for the Vercel functions in this folder.
// Files starting with "_" are not deployed as functions themselves.

import { createImageUrlBuilder } from '@sanity/image-url';
import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '../src/data/sanity.js';
import { DEFAULT_SITE_URL, SITE_NAME } from '../src/data/seo.js';
import { buildQueryUrl } from '../src/lib/sanity/queryUrl.js';

export { SITE_NAME };

const env = process.env;

export const config = {
  projectId: env.VITE_SANITY_PROJECT_ID || SANITY_PROJECT_ID,
  dataset: env.VITE_SANITY_DATASET || SANITY_DATASET,
  apiVersion: env.VITE_SANITY_API_VERSION || SANITY_API_VERSION,
};

export const SITE_URL = (env.VITE_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, '');

const imageBuilder = createImageUrlBuilder({ projectId: config.projectId, dataset: config.dataset });

/** 1200x630 JPEG, the size LinkedIn, WhatsApp, Facebook and X expect. */
export const shareImageUrl = (image) =>
  image?.asset?._ref
    ? imageBuilder.image(image).width(1200).height(630).fit('crop').format('jpg').quality(80).url()
    : undefined;

/** Runs a GROQ query against the public dataset (published posts only). */
export async function query(groq, params = {}) {
  const response = await fetch(buildQueryUrl(config, groq, params), {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Sanity request failed (${response.status})`);
  return (await response.json()).result;
}

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes text for use in HTML content and attribute values. */
export const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
