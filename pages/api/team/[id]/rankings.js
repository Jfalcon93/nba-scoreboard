import { cached } from "../../../../utils/cache";
import { TEAM_STATS_API, espnGet } from "../../../../utils/espnApi";
import { teamRoute } from "../../../../utils/teamRoute";

const oneDecimal = (value) => value.toFixed(1);
const percent = (value) => `${value.toFixed(1)}%`;
const signed = (value) => `${value > 0 ? "+" : ""}${value.toFixed(1)}`;

// get(own, opponent) reads a stat from the team's own numbers or from what its
// opponents do against it
const STATS = [
  { label: "Points", get: (own) => own("offensive", "avgPoints") },
  {
    label: "Points allowed",
    get: (own, opponent) => opponent("offensive", "avgPoints"),
    lowerIsBetter: true,
  },
  {
    // ESPN's own differential is cut off at one decimal, not rounded
    label: "Point differential",
    get: (own, opponent) =>
      own("offensive", "avgPoints") - opponent("offensive", "avgPoints"),
    format: signed,
  },
  { label: "Rebounds", get: (own) => own("general", "avgRebounds") },
  { label: "Assists", get: (own) => own("offensive", "avgAssists") },
  { label: "Steals", get: (own) => own("defensive", "avgSteals") },
  { label: "Blocks", get: (own) => own("defensive", "avgBlocks") },
  {
    label: "Turnovers",
    get: (own) => own("offensive", "avgTurnovers"),
    lowerIsBetter: true,
  },
  {
    label: "FG%",
    get: (own) => own("offensive", "fieldGoalPct"),
    format: percent,
  },
  {
    label: "3P%",
    get: (own) => own("offensive", "threePointPct"),
    format: percent,
  },
];

// Stat names are listed once for the whole response; each team only has a
// matching list of values, split into "Own ..." and "Opponent ..." categories
const createReader = (names, team) => {
  const readFrom = (side) => (category, stat) =>
    team.categories.find(
      (c) => c.name === category && c.displayName.startsWith(side)
    ).values[names[category].indexOf(stat)];
  return { own: readFrom("Own"), opponent: readFrom("Opponent") };
};

// Ranks every team at once: ESPN sends all 30 together, so one call covers
// every team page
const loadLeagueRankings = async () => {
  const data = await espnGet(TEAM_STATS_API, {
    region: "us",
    lang: "en",
    seasontype: 2,
    limit: 50,
  });
  // No stats until the season starts
  const teams = data.teams ?? [];
  if (teams.length < 1) return {};

  // Categories are listed twice, once for opponents, and only the first has names
  const names = Object.fromEntries(
    data.categories.filter((c) => c.names).map((c) => [c.name, c.names])
  );
  const readers = teams.map((team) => createReader(names, team));
  const columns = STATS.map((stat) => ({
    ...stat,
    values: readers.map(({ own, opponent }) => stat.get(own, opponent)),
  }));

  // ESPN leaves most of its own ranks blank, so rank every team here. 1st is
  // always best, and tied teams share a rank.
  const rankTeam = (index) =>
    columns.map(({ label, values, lowerIsBetter, format = oneDecimal }) => {
      const value = values[index];
      const better = values.filter((v) =>
        lowerIsBetter ? v < value : v > value
      );
      return { label, value: format(value), rank: better.length + 1 };
    });
  return Object.fromEntries(
    teams.map((team, i) => [
      team.team.id,
      { teamCount: teams.length, rankings: rankTeam(i) },
    ])
  );
};

export default teamRoute("rankings", 60, async (id) => {
  const league = await cached("league rankings", 240, loadLeagueRankings);
  return league[id] ?? { teamCount: 0, rankings: [] };
});
