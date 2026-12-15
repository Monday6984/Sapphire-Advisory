import { useEffect, useState } from 'react';
import { sanityFetch } from './fetch';

// Results are kept for a minute, so moving between pages doesn't refetch.
// New posts still appear on the next visit or refresh.
const CACHE_MS = 60 * 1000;
const cache = new Map();

const keyFor = (query, params) => `${query}::${JSON.stringify(params)}`;

function readCache(key) {
  const entry = cache.get(key);
  return entry && Date.now() - entry.time < CACHE_MS ? entry : undefined;
}

/**
 * Runs a GROQ query and tracks its state.
 * Returns { status: 'loading' | 'success' | 'error', data }.
 * `params` must be a plain object (it is compared by value).
 */
export function useSanityQuery(query, params = {}) {
  const key = keyFor(query, params);
  const [state, setState] = useState(() => {
    const cached = readCache(key);
    return cached ? { key, status: 'success', data: cached.data } : { key, status: 'loading' };
  });

  useEffect(() => {
    const cached = readCache(key);
    if (cached) {
      setState({ key, status: 'success', data: cached.data });
      return undefined;
    }

    const controller = new AbortController();
    setState({ key, status: 'loading' });

    sanityFetch(query, params, { signal: controller.signal })
      .then((data) => {
        cache.set(key, { data, time: Date.now() });
        setState({ key, status: 'success', data });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        if (import.meta.env.DEV) console.warn('[insights]', error);
        setState({ key, status: 'error' });
      });

    return () => controller.abort();
    // `key` already encodes query and params
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // A params change renders once before the effect runs: report loading,
  // not the previous query's data.
  return state.key === key ? state : { key, status: 'loading' };
}
