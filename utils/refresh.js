// Refresh timing for useAutoRefresh: how many ms until data is out of date.
// Infinity means only refresh when the tab is reopened; null means never.
export const REFRESH_INTERVAL = 30 * 1000;

// Live games change constantly and upcoming ones at tipoff (or soon after, if
// it's late). Finished and postponed games have nothing to wait for.
export const gameRefreshDelay = (game) => {
  if (game.gameStatus === 2) return REFRESH_INTERVAL;
  if (game.gameStatus === 1 && game.startTime) {
    return Math.max(new Date(game.startTime) - Date.now(), REFRESH_INTERVAL);
  }
  return Infinity;
};

export const gamesRefreshDelay = (games) =>
  Math.min(...games.map(gameRefreshDelay));

// For stats and standings, which only move when a game ends
export const refreshOnReturn = () => Infinity;
