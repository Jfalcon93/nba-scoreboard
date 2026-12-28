import { useState } from "react";
import PageLayout from "../components/PageLayout";
import ToggleButton from "../components/ToggleButton";
import StandingsTable from "../components/standings/StandingsTable";
import { refreshOnReturn } from "../utils/refresh";
import useAutoRefresh from "../utils/useAutoRefresh";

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
  const { data, loading } = useAutoRefresh("/api/standings", refreshOnReturn);
  const [view, setView] = useState("conference");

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
    <PageLayout title="NBA Standings" back={{ href: "/", label: "scores" }}>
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
          <ToggleButton
            selected={view === "conference"}
            onClick={() => setView("conference")}
          >
            conference
          </ToggleButton>
          <ToggleButton
            selected={view === "league"}
            onClick={() => setView("league")}
          >
            league
          </ToggleButton>
        </div>
      </header>
      {content}
    </PageLayout>
  );
};

export default Standings;
