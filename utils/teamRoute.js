import { isNbaTeam } from "./utils";

// Builds an /api/team/[id]/... handler: checks the team id, then responds with
// whatever load(id) returns. `name` is what the error message says failed.
export const teamRoute = (name, load) => async (req, res) => {
  if (!isNbaTeam(req.query.id)) {
    return res.status(404).json({ error: "Team not found" });
  }
  try {
    res.status(200).json(await load(req.query.id));
  } catch (error) {
    console.log(error.message);
    res.status(502).json({ error: `Unable to load ${name}` });
  }
};
