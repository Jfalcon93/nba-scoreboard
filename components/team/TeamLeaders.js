import Image from "next/image";

const TeamLeaders = ({ leaders }) => {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 sm:gap-y-6">
      {leaders.map((leader) => (
        <div
          key={leader.title}
          className="flex items-center gap-3 py-3 border-t border-zinc-800"
        >
          <span className="w-14 h-14 flex-none overflow-hidden rounded-full bg-zinc-900">
            {leader.headshot && (
              <Image
                src={leader.headshot}
                width={112}
                height={81}
                alt=""
                className="w-full h-full object-cover object-top"
              />
            )}
          </span>
          <div className="min-w-0">
            <h3 className="text-[13px] text-zinc-400">{leader.title}</h3>
            <p className="text-[26px] leading-8 font-semibold tabular-nums">
              {leader.value}
            </p>
            <p className="text-sm text-zinc-300 truncate">
              {leader.name}{" "}
              <span className="text-[11px] text-zinc-400">
                {leader.position}
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamLeaders;
