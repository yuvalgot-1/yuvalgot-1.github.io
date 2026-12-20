// The last route list this browser saw, so a returning visitor sees the feed right
// away instead of waiting for Supabase (the project sits in Mumbai, several round
// trips away from a phone in Israel). Fresh data replaces it as soon as it arrives.
// Only published routes are kept: they are public anyway, so a creator's drafts never
// stay behind on a shared device.
const KEY = 'maslulim:routesCache';
const VERSION = 1;
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

export function readRoutesCache() {
  try {
    const cached = JSON.parse(window.localStorage.getItem(KEY));
    if (!cached || cached.v !== VERSION || !Array.isArray(cached.routes)) return null;
    if (Date.now() - cached.at > MAX_AGE_MS) return null;
    return { routes: cached.routes, ratings: cached.ratings || {} };
  } catch {
    return null;
  }
}

function write(fields) {
  try {
    const current = readRoutesCache() || { routes: [], ratings: {} };
    window.localStorage.setItem(KEY, JSON.stringify({ ...current, ...fields, v: VERSION, at: Date.now() }));
  } catch {
    // storage full or unavailable: the app works without the copy
  }
}

export function saveRoutesToCache(routes) {
  write({ routes: routes.filter((r) => r.published) });
}

export function saveRatingsToCache(ratings) {
  write({ ratings });
}
