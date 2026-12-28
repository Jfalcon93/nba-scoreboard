import Image from "next/image";
import Streak from "../Streak";

const TeamHeader = ({ team }) => {
  return (
    <header className="flex items-center gap-4 sm:gap-6 mt-4">
      <Image
        src={team.logo}
        width={88}
        height={88}
        alt=""
        className="w-16 h-16 sm:w-[88px] sm:h-[88px] flex-none"
      />
      <div className="flex flex-col gap-1 min-w-0">
        <h1 className="text-2xl sm:text-[32px] sm:leading-tight font-medium tracking-tight">
          {team.name}
        </h1>
        <p className="text-[15px] text-zinc-300">
          {[team.record, team.standing].filter(Boolean).join(" · ")}
        </p>
        <p className="text-[13px] text-zinc-400">
          Home {team.home} · Away {team.away} · Streak{" "}
          <Streak value={team.streak} />
        </p>
      </div>
    </header>
  );
};

export default TeamHeader;
