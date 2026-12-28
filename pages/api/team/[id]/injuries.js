import axios from "axios";
import { teamRoute } from "../../../../utils/teamRoute";

const INJURIES_URL =
  "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/injuries";

export default teamRoute("injuries", async (id) => {
  const response = await axios.get(INJURIES_URL, { params: { team: id } });
  return {
    injuries: (response.data.injuries ?? []).map((injury) => ({
      id: injury.id,
      name: injury.athlete.displayName,
      position: injury.athlete.position?.abbreviation ?? "",
      // "Out", "Day-To-Day", ...
      status: injury.status,
      comment: injury.shortComment ?? "",
    })),
  };
});
