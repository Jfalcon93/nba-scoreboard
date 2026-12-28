import { ordinal } from "../../utils/utils";

// Green for the top third of the league, red for the bottom third
const rankColor = (rank, teamCount) => {
  if (rank <= teamCount / 3) return "text-emerald-400";
  if (rank > (teamCount * 2) / 3) return "text-red-400";
  return "text-white";
};

const TeamRankings = ({ rankings, teamCount }) => {
  return (
    <dl className="grid md:grid-cols-2 gap-x-12">
      {rankings.map(({ label, value, rank }) => (
        <div
          key={label}
          className="flex items-baseline gap-4 py-2.5 border-t border-zinc-800 tabular-nums"
        >
          <dt className="flex-1 text-[15px] text-zinc-300">{label}</dt>
          <dd className="text-[15px] text-zinc-300">{value}</dd>
          <dd
            className={`w-12 text-right text-[15px] font-semibold ${rankColor(rank, teamCount)}`}
          >
            {ordinal(rank)}
          </dd>
        </div>
      ))}
    </dl>
  );
};

export default TeamRankings;
