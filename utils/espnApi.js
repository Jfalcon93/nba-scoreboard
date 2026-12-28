import { fetchJson } from "./fetchJson";

// Where each kind of ESPN data lives
export const SITE_API =
  "https://site.api.espn.com/apis/site/v2/sports/basketball/nba";
export const STANDINGS_API =
  "https://site.api.espn.com/apis/v2/sports/basketball/nba/standings";
export const TEAM_STATS_API =
  "https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/statistics/byteam";
export const CORE_API =
  "https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba";

const TIMEOUT = 8 * 1000;

export const espnGet = (url, params = {}) => {
  const query = new URLSearchParams(params).toString();
  return fetchJson(query ? `${url}?${query}` : url, {
    signal: AbortSignal.timeout(TIMEOUT),
  });
};
