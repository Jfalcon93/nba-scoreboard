import axios from "axios";
import { getLogo } from "../../../../utils/espn";
import { teamRoute } from "../../../../utils/teamRoute";

const TEAMS_URL =
  "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/teams";

export default teamRoute("team", async (id) => {
  const response = await axios.get(`${TEAMS_URL}/${id}`);
  const { team } = response.data;
  // Records are missing until the season starts
  const record = (type) => team.record?.items?.find((r) => r.type === type);
  return {
    teamId: team.id,
    name: team.displayName,
    logo: getLogo(team),
    record: record("total")?.summary ?? "0-0",
    home: record("home")?.summary ?? "0-0",
    away: record("road")?.summary ?? "0-0",
    streak:
      record("total")?.stats.find((s) => s.name === "streak")?.value ?? 0,
    // "1st in Pacific Division"; ESPN words conference places as "4th in
    // Eastern Conference Division"
    standing: (team.standingSummary ?? "").replace(
      "Conference Division",
      "Conference"
    ),
  };
});
