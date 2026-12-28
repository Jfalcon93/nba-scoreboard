import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import LiveBadge from "../LiveBadge";
import TeamLink from "../TeamLink";
import { liveStatus } from "../../utils/utils";

const COLLAPSED_COUNT = 5;

const Opponent = ({ game }) => {
  const { opponent } = game;
  return (
    <span className="flex items-center gap-2">
      <span className="w-5 flex-none text-[13px] text-zinc-400">
        {game.isAway ? "@" : "vs"}
      </span>
      <TeamLink
        teamId={opponent.teamId}
        className="inline-flex items-center gap-2 min-h-[44px]"
      >
        <Image
          src={opponent.logo}
          width={24}
          height={24}
          alt=""
          className="w-6 h-6 flex-none"
        />
        <span className="sm:hidden">{opponent.tricode}</span>
        <span className="hidden sm:inline">{opponent.name}</span>
      </TeamLink>
    </span>
  );
};

const BoxscoreLink = ({ game, children }) => (
  <Link
    href={{ pathname: "/boxscore", query: { bid: game.gameId } }}
    className="inline-flex items-center gap-2 min-h-[44px] underline decoration-zinc-700 underline-offset-4 transition duration-300 hover:decoration-white"
  >
    {children}
  </Link>
);

const Result = ({ game }) => {
  // "Final/OT" -> "OT"
  const overtime = game.gameStatusText.split("/")[1];
  return (
    <BoxscoreLink game={game}>
      <span
        className={`font-semibold ${game.won ? "text-emerald-400" : "text-red-400"}`}
      >
        {game.won ? "W" : "L"}
      </span>
      <span>
        {game.score}–{game.opponentScore}
      </span>
      {overtime && <span className="text-xs text-zinc-400">{overtime}</span>}
    </BoxscoreLink>
  );
};

const StartTime = ({ game }) => (
  <BoxscoreLink game={game}>
    {game.gameStatus === 2 ? (
      <span className="text-[13px]">
        <LiveBadge>{liveStatus(game.period, game.clock)}</LiveBadge>
      </span>
    ) : (
      game.gameStatusText
    )}
  </BoxscoreLink>
);

// A team's games, five at a time until expanded. `type` is "results" for
// finished games or "upcoming".
const GamesTable = ({ caption, type, games }) => {
  const [expanded, setExpanded] = useState(false);
  const isResults = type === "results";
  const shown = expanded ? games : games.slice(0, COLLAPSED_COUNT);
  const headClass = "py-2 text-left font-normal";

  return (
    <div>
      <table className="w-full text-sm tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-zinc-800 text-xs text-zinc-400">
            <th scope="col" className={`${headClass} w-24 sm:w-40`}>
              Date
            </th>
            <th scope="col" className={headClass}>
              Opponent
            </th>
            <th scope="col" className={`${headClass} sm:w-48`}>
              {isResults ? "Result" : "Time"}
            </th>
            {!isResults && (
              <th scope="col" className={`${headClass} hidden sm:table-cell w-40`}>
                National TV
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {shown.map((game) => (
            <tr key={game.gameId} className="border-b border-zinc-900">
              <td className="text-zinc-300 whitespace-nowrap">{game.date}</td>
              <td>
                <Opponent game={game} />
              </td>
              <td className="whitespace-nowrap">
                {isResults ? <Result game={game} /> : <StartTime game={game} />}
              </td>
              {!isResults && (
                <td className="hidden sm:table-cell text-zinc-400">
                  {game.nationalTv.join(", ") || "-"}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {games.length > COLLAPSED_COUNT && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
          className="min-h-[44px] mt-2 text-[15px] text-indigo-400 transition duration-300 ease-in-out hover:text-white"
        >
          {expanded ? "[ show fewer ]" : `[ show all ${games.length} ]`}
        </button>
      )}
    </div>
  );
};

export default GamesTable;
