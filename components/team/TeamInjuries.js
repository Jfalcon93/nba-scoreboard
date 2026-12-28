const statusColor = (status) =>
  status === "Out" ? "text-red-400" : "text-amber-400";

const TeamInjuries = ({ injuries }) => {
  return (
    <ul className="grid md:grid-cols-2 gap-x-12">
      {injuries.map((injury) => (
        <li key={injury.id} className="py-3 border-t border-zinc-800">
          <div className="flex justify-between items-baseline gap-3 text-[15px]">
            <span>
              {injury.name}{" "}
              <span className="text-[11px] text-zinc-400">
                {injury.position}
              </span>
            </span>
            <span
              className={`flex-none text-[13px] font-semibold ${statusColor(injury.status)}`}
            >
              {injury.status}
            </span>
          </div>
          <p className="mt-1 text-[13px] text-zinc-400">{injury.comment}</p>
        </li>
      ))}
    </ul>
  );
};

export default TeamInjuries;
