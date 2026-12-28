import { CORE_API, SITE_API, espnGet } from "../../../../utils/espnApi";
import { teamRoute } from "../../../../utils/teamRoute";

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
    const data = await espnGet(
      `${CORE_API}/seasons/${year}/types/2/teams/${id}/leaders`
    );
    return data.categories;
  } catch (error) {
    if (error.status === 404) return [];
    throw error;
  }
};

export default teamRoute("leaders", 300, async (id) => {
  const { athletes, season } = await espnGet(`${SITE_API}/teams/${id}/roster`);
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
