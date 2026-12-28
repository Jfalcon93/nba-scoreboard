// Helpers shared by the API routes for turning ESPN game data into what the
// components display

// ESPN state is "pre" | "in" | "post"; postponed/canceled games are "post"
// but not completed, so show them like an upcoming game with ESPN's status text
export const getGameStatus = (status) => {
  if (status.type.state === "in") return 2;
  if (status.type.state === "post" && status.type.completed) return 3;
  return 1;
};

// When an upcoming game starts; null once it has started, or if it's postponed
export const getStartTime = (status, date) =>
  status.type.state === "pre" ? date : null;

export const getStatusText = (status, date) => {
  if (status.type.state !== "pre") {
    return status.type.shortDetail;
  }
  const startTime = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/New_York",
  }).format(new Date(date));
  return `${startTime} ET`;
};

export const getClock = (status) => {
  if (status.type.name === "STATUS_HALFTIME") return "Half";
  if (status.type.name === "STATUS_END_PERIOD") return "End";
  return status.displayClock;
};

// Site background is black, so prefer the dark-mode logo. The scoreboard
// gives team.logoDark; the game summary and standings give a list of logos
// tagged by rel, and standings only has the dark scoreboard logo.
export const getLogo = (team) => {
  if (team.logoDark || team.logo) return team.logoDark ?? team.logo;
  const logos = team.logos ?? [];
  const dark = logos.filter((l) => l.rel.includes("dark"));
  const logo = dark.find((l) => !l.rel.includes("scoreboard")) ?? dark[0];
  return (logo ?? logos[0])?.href;
};
