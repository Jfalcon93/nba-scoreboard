import axios from "axios";
import { teamRoute } from "../../../../utils/teamRoute";

const TEAMS_URL =
  "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams";
const SEASONS_URL =
  "https://sports.core.api.espn.com/v2/sports/basketball/leagues/nba/seasons";

// ESPN's category name -> the title the page uses
const CATEGORIES = [
  ["pointsPerGame", "Points"],
  ["reboundsPerGame", "Rebounds"],
  ["assistsPerGame", "Assists"],
  ["stealsPerGame", "Steals"],
  ["blocksPerGame", "Blocks"],
  ["fieldGoalPercentage", "FG%"],
  ["3PointMadePerGame", "3-pointers made"],
  ["minutesPerGame", "Minutes"],
];

// Leaders only link to their athlete: ".../athletes/3945274?lang=en"
const getAthleteId = (leader) =>
  leader.athlete.$ref.match(/\/athletes\/(\d+)/)?.[1];

// Regular season leaders. ESPN has none (404) until the first game is played.
const loadCategories = async (id, year) => {
  try {
    const response = await axios.get(
      `${SEASONS_URL}/${year}/types/2/teams/${id}/leaders`
    );
    return response.data.categories;
  } catch (error) {
    if (error.response?.status === 404) return [];
    throw error;
  }
};

export default teamRoute("leaders", async (id) => {
  const roster = await axios.get(`${TEAMS_URL}/${id}/roster`);
  const { athletes, season } = roster.data;
  const players = new Map(athletes.map((a) => [a.id, a]));
  const categories = await loadCategories(id, season.year);

  const leaders = CATEGORIES.map(([name, title]) => {
    // Players who have left the team stay in ESPN's list, so take the best
    // one still on the roster
    const leader = categories
      .find((c) => c.name === name)
      ?.leaders.find((l) => players.has(getAthleteId(l)));
    if (!leader) return null;
    const player = players.get(getAthleteId(leader));
    return {
      title,
      value: leader.displayValue,
      name: player.displayName,
      position: player.position?.abbreviation ?? "",
      headshot: player.headshot?.href ?? null,
    };
  });
  return { leaders: leaders.filter(Boolean) };
});
