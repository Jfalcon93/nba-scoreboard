import { useEffect, useState } from "react";
import { fetchJson } from "./fetchJson";
import { REFRESH_INTERVAL } from "./refresh";

// Data older than this is refreshed when the tab is reopened
const STALE_AFTER = 5 * 60 * 1000;
// Don't set timers for games further off than this
const MAX_WAIT = 12 * 60 * 60 * 1000;

// Fetches url, then refetches after getDelay(data) ms (see refresh.js).
// Refreshes pause while the tab is hidden and catch up when it's visible
// again. A failed refresh keeps the last data; a 4xx stops retrying.
// getDelay must be a stable (module-level) function.
export default function useAutoRefresh(url, getDelay) {
  const [result, setResult] = useState({ url: null, data: null, error: null });

  useEffect(() => {
    if (!url) return;
    let timer;
    let cancelled = false;
    let inFlight = false;
    let loadedAt = 0;
    let delay = 0;

    const schedule = () => {
      clearTimeout(timer);
      if (document.hidden || delay === null || delay > MAX_WAIT) return;
      timer = setTimeout(load, loadedAt + delay - Date.now());
    };

    const load = async () => {
      if (inFlight) return;
      inFlight = true;
      try {
        const data = await fetchJson(url);
        if (cancelled) return;
        setResult({ url, data, error: null });
        delay = getDelay(data);
      } catch (error) {
        if (cancelled) return;
        setResult((prev) => ({
          url,
          data: prev.url === url ? prev.data : null,
          error,
        }));
        delay = error.status < 500 ? null : REFRESH_INTERVAL;
      }
      inFlight = false;
      loadedAt = Date.now();
      schedule();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearTimeout(timer);
      } else if (!inFlight && delay !== null) {
        // Load now if the data went stale while hidden, else resume waiting
        const staleAfter = Math.min(delay, STALE_AFTER);
        if (Date.now() - loadedAt >= staleAfter) load();
        else schedule();
      }
    };

    load();
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [url, getDelay]);

  // Until the first response for this url arrives, report loading
  const current = result.url === url;
  return {
    data: current ? result.data : null,
    error: current ? result.error : null,
    loading: Boolean(url) && !current,
  };
}
