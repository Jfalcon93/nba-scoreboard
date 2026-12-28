// Keeps API results in memory for a short time so visitors share ESPN calls.
// Oldest entries are dropped past the limit, since every game has its own.
const MAX_ENTRIES = 200;
const entries = new Map();

// Returns the saved result for key, or calls load() and saves it for
// `seconds`. Requests that arrive while it loads share the same call.
export const cached = (key, seconds, load) => {
  const entry = entries.get(key);
  if (entry && entry.expires > Date.now()) return entry.promise;

  const promise = load();
  entries.delete(key);
  entries.set(key, { promise, expires: Date.now() + seconds * 1000 });
  if (entries.size > MAX_ENTRIES) {
    entries.delete(entries.keys().next().value);
  }
  // Don't save failures
  promise.catch(() => {
    if (entries.get(key)?.promise === promise) entries.delete(key);
  });
  return promise;
};

// Responds with a cached result, and lets a CDN in front of the app reuse it
// for as long. Browsers always ask again.
export const sendCached = async (res, key, seconds, load) => {
  const data = await cached(key, seconds, load);
  res.setHeader("Cache-Control", `public, max-age=0, s-maxage=${seconds}`);
  res.status(200).json(data);
};
