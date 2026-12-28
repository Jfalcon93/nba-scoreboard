import { SITE_API, espnGet } from "../../../../utils/espnApi";
import { teamRoute } from "../../../../utils/teamRoute";

export default teamRoute("injuries", 120, async (id) => {
  const data = await espnGet(`${SITE_API}/injuries`, { team: id });
  return {
    injuries: (data.injuries ?? []).map((injury) => ({
      id: injury.id,
      name: injury.athlete.displayName,
      position: injury.athlete.position?.abbreviation ?? "",
      // "Out", "Day-To-Day", ...
      status: injury.status,
      comment: injury.shortComment ?? "",
    })),
  };
});
