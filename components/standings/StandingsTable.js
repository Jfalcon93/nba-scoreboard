import Image from "next/image";

const COLUMNS = ["W", "L", "PCT", "GB", "STRK", "L10", "HOME", "AWAY"];

// Narrow enough that a phone shows everything through STRK without scrolling
const columnWidth = (col) =>
  col === "W" || col === "L" ? "w-9 lg:w-16" : "w-12 lg:w-[72px]";

const stickyCell = "sticky left-0 bg-black";

const formatStreak = (streak) => {
  if (streak > 0) return `W${streak}`;
  if (streak < 0) return `L${-streak}`;
  return "-";
};

const streakColor = (streak) => {
  if (streak > 0) return "text-emerald-400";
  if (streak < 0) return "text-red-400";
  return "text-zinc-400";
};

const GroupRow = ({ label }) => (
  <tr>
    <th
      colSpan={COLUMNS.length + 1}
      scope="colgroup"
      className={`${stickyCell} pt-4 pb-1.5 text-left text-xs font-semibold uppercase tracking-[0.08em] text-zinc-400`}
    >
      {label}
    </th>
  </tr>
);

// `dim` fades teams outside the playoff picture, like the losing team of a
// finished game on the scoreboard
const TeamRow = ({ team, dim }) => {
  const record = dim ? "text-zinc-400" : "font-semibold text-white";
  const stat = `text-right ${dim ? "text-zinc-400" : "text-zinc-300"}`;

  return (
    <tr className="border-b border-zinc-900">
      <th
        scope="row"
        className={`${stickyCell} py-2 pr-2 text-left font-normal whitespace-nowrap`}
      >
        <span className="flex items-center gap-3">
          <span className="w-5 flex-none text-right text-xs text-zinc-400">
            {team.rank}
          </span>
          <Image
            src={team.logo}
            width={24}
            height={24}
            alt=""
            className="w-6 h-6 flex-none"
          />
          <span className={`w-11 flex-none text-[15px] ${record}`}>
            {team.tricode}
          </span>
          <span className={`sr-only sm:not-sr-only ${dim ? "text-zinc-400" : "text-zinc-300"}`}>
            {team.name}
          </span>
        </span>
      </th>
      <td className={`text-right ${record}`}>{team.wins}</td>
      <td className={`text-right ${record}`}>{team.losses}</td>
      <td className={stat}>{team.winPct}</td>
      <td className={stat}>{team.gamesBehind}</td>
      <td className={`text-right ${streakColor(team.streak)}`}>
        {formatStreak(team.streak)}
      </td>
      <td className={stat}>{team.lastTen}</td>
      <td className={stat}>{team.home}</td>
      <td className={stat}>{team.away}</td>
    </tr>
  );
};

// `groups` is a list of { label, teams, dim }; label is optional
const StandingsTable = ({ caption, groups }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] text-sm tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-zinc-800 text-xs text-zinc-400">
            <th scope="col" className={`${stickyCell} py-2 text-left font-normal`}>
              Team
            </th>
            {COLUMNS.map((col) => (
              <th
                key={col}
                scope="col"
                className={`${columnWidth(col)} text-right font-normal`}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group, i) => [
            group.label && <GroupRow key={i} label={group.label} />,
            ...group.teams.map((team) => (
              <TeamRow key={team.teamId} team={team} dim={group.dim} />
            )),
          ])}
        </tbody>
      </table>
    </div>
  );
};

export default StandingsTable;
