import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/Navbar";
import StandingsTable from "../components/standings/StandingsTable";
import useAutoRefresh from "../utils/useAutoRefresh";

// Standings only move when a game ends, so load once and catch up when the
// tab is opened again
const keepRefreshing = () => false;

// Seeds 1-6 make the playoffs, 7-10 go to the play-in, the rest are out
const conferenceGroups = (teams) => [
  { label: "Playoffs", teams: teams.slice(0, 6) },
  { label: "Play-in", teams: teams.slice(6, 10) },
  { label: "Lottery", teams: teams.slice(10), dim: true },
];

const Conference = ({ title, teams }) => {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-medium">{title}</h2>
      <StandingsTable
        caption={`${title} standings`}
        groups={conferenceGroups(teams)}
      />
    </section>
  );
};

const Standings = () => {
  const { data, loading } = useAutoRefresh("/api/standings", keepRefreshing);
  const [view, setView] = useState("conference");

  const toggleClass = (target) =>
    `min-h-[44px] px-3 text-[15px] text-indigo-400 transition duration-300 ease-in-out hover:text-white ${
      view === target ? "underline decoration-2 underline-offset-4" : ""
    }`;

  let content;
  if (loading) {
    content = <p className="mt-10">...loading</p>;
  } else if (!data) {
    content = <p className="mt-10">Unable to load standings. Try again later.</p>;
  } else if (view === "conference") {
    content = (
      <>
        <Conference title="Eastern Conference" teams={data.east} />
        <Conference title="Western Conference" teams={data.west} />
        <p className="mt-6 text-[13px] text-zinc-400">
          Ranked by win percentage. Ties don&apos;t use the NBA&apos;s
          tiebreakers, so seeds can differ from the official standings.
        </p>
      </>
    );
  } else {
    content = (
      <section className="mt-10">
        <StandingsTable
          caption="League standings"
          groups={[{ teams: data.league }]}
        />
      </section>
    );
  }

  return (
    <div className="min-h-screen font-sans text-white bg-black">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>NBA Standings</title>
      </Head>
      <div className="max-w-[1040px] mx-auto px-4 sm:px-8 lg:px-12 pb-24">
        <Navbar />
        <Link
          href="/"
          className="inline-flex items-center min-h-[44px] mt-8 text-[15px] text-indigo-400 transition duration-300 ease-in-out hover:text-white"
        >
          [ ← scores ]
        </Link>
        <header className="flex flex-wrap justify-between items-end gap-4 mt-4">
          <div className="flex flex-col gap-1">
            <h1 className="text-[32px] font-medium tracking-tight">
              NBA Standings
            </h1>
            <p className="min-h-[22px] text-[15px] text-zinc-300">
              {data && `${data.season} season`}
            </p>
          </div>
          <div className="flex -mx-3">
            <button
              type="button"
              aria-pressed={view === "conference"}
              onClick={() => setView("conference")}
              className={toggleClass("conference")}
            >
              [ conference ]
            </button>
            <button
              type="button"
              aria-pressed={view === "league"}
              onClick={() => setView("league")}
              className={toggleClass("league")}
            >
              [ league ]
            </button>
          </div>
        </header>
        {content}
      </div>
    </div>
  );
};

export default Standings;
