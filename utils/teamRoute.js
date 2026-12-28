import { sendCached } from "./cache";
import { isNbaTeam } from "./utils";

// Builds an /api/team/[id]/... handler: checks the team id, then responds with
// whatever load(id) returns, cached for `seconds`. `name` is what the error
// message says failed.
export const teamRoute = (name, seconds, load) => async (req, res) => {
  const { id } = req.query;
  if (!isNbaTeam(id)) {
    return res.status(404).json({ error: "Team not found" });
  }
  try {
    await sendCached(res, `${name}:${id}`, seconds, () => load(id));
  } catch (error) {
    console.log(error.message);
    res.status(502).json({ error: `Unable to load ${name}` });
  }
};
