import axios from "axios";
import { teamRoute } from "../../../../utils/teamRoute";

const TEAM_STATS_URL =
  "https://site.web.api.espn.com/apis/common/v3/sports/basketball/nba/statistics/byteam";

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

export default teamRoute("rankings", async (id) => {
  const response = await axios.get(TEAM_STATS_URL, {
    params: { region: "us", lang: "en", seasontype: 2, limit: 50 },
  });
  const teams = response.data.teams ?? [];
  const index = teams.findIndex((t) => t.team.id === id);
  // No stats until the season starts
  if (index === -1) return { teamCount: 0, rankings: [] };

  // Categories are listed twice, once for opponents, and only the first has names
  const names = Object.fromEntries(
    response.data.categories.filter((c) => c.names).map((c) => [c.name, c.names])
  );
  const readers = teams.map((team) => createReader(names, team));

  // ESPN leaves most of its own ranks blank, so rank every team here. 1st is
  // always best, and tied teams share a rank.
  const rankings = STATS.map(
    ({ label, get, lowerIsBetter, format = oneDecimal }) => {
      const values = readers.map(({ own, opponent }) => get(own, opponent));
      const value = values[index];
      const better = values.filter((v) =>
        lowerIsBetter ? v < value : v > value
      );
      return { label, value: format(value), rank: better.length + 1 };
    }
  );
  return { teamCount: teams.length, rankings };
});
