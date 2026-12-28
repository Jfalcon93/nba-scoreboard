import axios from "axios";
import {
  getGameStatus,
  getStatusText,
  getClock,
  getLogo,
} from "../../../../utils/espn";
import { teamRoute } from "../../../../utils/teamRoute";

const TEAMS_URL =
  "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams";

// ESPN splits a season's schedule: regular season, play-in, playoffs
const SEASON_TYPES = [2, 5, 3];

// "Fri, Dec 25"
const formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "America/New_York",
  }).format(new Date(date));

const formatGame = (event, id) => {
  const competition = event.competitions[0];
  const { status, competitors } = competition;
  const team = competitors.find((c) => c.team.id === id);
  const opponent = competitors.find((c) => c.team.id !== id);
  const isPre = status.type.state === "pre";
  return {
    gameId: event.id,
    gameStatus: getGameStatus(status),
    gameStatusText:
      isPre && competition.timeValid === false
        ? "TBD"
        : getStatusText(status, event.date),
    period: status.period,
    clock: getClock(status),
    date: formatDate(event.date),
    isAway: team.homeAway === "away" && !competition.neutralSite,
    nationalTv: (competition.broadcasts ?? [])
      .filter((b) => b.market.type === "National")
      .map((b) => b.media.shortName),
    opponent: {
      teamId: opponent.team.id,
      tricode: opponent.team.abbreviation,
      name: opponent.team.shortDisplayName,
      logo: getLogo(opponent.team),
    },
    won: team.winner === true,
    isCupFinal: (competition.notes ?? []).some(
      (n) => n.headline === "NBA Cup Championship"
    ),
    // Only finished games have scores here
    score: team.score?.displayValue ?? "",
    opponentScore: opponent.score?.displayValue ?? "",
  };
};

// A postponed game stays on its old date after the makeup game is added
const isStale = (event) => {
  const { type } = event.competitions[0].status;
  return (
    type.state === "post" && !type.completed && new Date(event.date) < new Date()
  );
};

export default teamRoute("schedule", async (id) => {
  const responses = await Promise.all(
    SEASON_TYPES.map((seasontype) =>
      axios.get(`${TEAMS_URL}/${id}/schedule`, { params: { seasontype } })
    )
  );
  const games = responses
    .flatMap((r) => r.data.events ?? [])
    .filter((event) => !isStale(event))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .map((event) => formatGame(event, id));
  return {
    // Most recent first
    results: games.filter((g) => g.gameStatus === 3).reverse(),
    upcoming: games.filter((g) => g.gameStatus !== 3),
  };
});
