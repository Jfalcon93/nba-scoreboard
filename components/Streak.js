// `value` is +N for a win streak, -N for a losing streak, 0 for none
const Streak = ({ value }) => {
  if (value > 0) return <span className="text-emerald-400">W{value}</span>;
  if (value < 0) return <span className="text-red-400">L{-value}</span>;
  return <span className="text-zinc-400">-</span>;
};

export default Streak;
