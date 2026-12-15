import { sanityConfig } from './config';
import { buildQueryUrl } from './queryUrl';

const TIMEOUT_MS = 10000;

/**
 * Runs a GROQ query against the public dataset and returns its result.
 * Throws on network errors, timeouts and non-2xx responses.
 */
export async function sanityFetch(query, params = {}, { signal } = {}) {
  const url = buildQueryUrl({ ...sanityConfig, host: sanityConfig.mockHost }, query, params);

  // Abort on the caller's signal or after TIMEOUT_MS, whichever comes first
  const timeout = AbortSignal.timeout(TIMEOUT_MS);
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout;

  const response = await fetch(url, { signal: combined });
  if (!response.ok) {
    throw new Error(`Sanity request failed (${response.status})`);
  }

  const body = await response.json();
  return body.result;
}
