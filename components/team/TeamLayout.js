import Head from "next/head";
import TeamHeader from "./TeamHeader";
import TeamSection from "./TeamSection";
import TeamLeaders from "./TeamLeaders";
import TeamInjuries from "./TeamInjuries";
import TeamRankings from "./TeamRankings";
import GamesTable from "./GamesTable";
import { gamesRefreshDelay, refreshOnReturn } from "../../utils/refresh";
import useAutoRefresh from "../../utils/useAutoRefresh";

const getScheduleDelay = (data) => gamesRefreshDelay(data.upcoming);

const TeamLayout = ({ teamId }) => {
  const url = `/api/team/${teamId}`;
  const team = useAutoRefresh(url, refreshOnReturn);
  const leaders = useAutoRefresh(`${url}/leaders`, refreshOnReturn);
  const injuries = useAutoRefresh(`${url}/injuries`, refreshOnReturn);
  const rankings = useAutoRefresh(`${url}/rankings`, refreshOnReturn);
  const schedule = useAutoRefresh(`${url}/schedule`, getScheduleDelay);

  const cupFinal = schedule.data?.results.find((g) => g.isCupFinal);

  let header;
  if (team.data) {
    header = <TeamHeader team={team.data} />;
  } else {
    header = (
      <p className="mt-4 min-h-[88px]">
        {team.loading ? "...loading" : "Unable to load team. Try again later."}
      </p>
    );
  }

  return (
    <>
      <Head>
        <title>{team.data ? `${team.data.name} | NBA Games` : "NBA Games"}</title>
      </Head>
      {header}
      <TeamSection
        title="Team leaders"
        note="Per game, regular season."
        result={leaders}
        items={(data) => data.leaders}
        empty="No stats yet this season."
      >
        {(list) => <TeamLeaders leaders={list} />}
      </TeamSection>
      <TeamSection
        title="Injuries"
        result={injuries}
        items={(data) => data.injuries}
        empty="No injuries reported."
      >
        {(list) => <TeamInjuries injuries={list} />}
      </TeamSection>
      <TeamSection
        title="League rankings"
        note="Per game, regular season. 1st is always best, so for points allowed and turnovers it means the fewest."
        result={rankings}
        items={(data) => data.rankings}
        empty="No stats yet this season."
      >
        {(list) => (
          <TeamRankings rankings={list} teamCount={rankings.data.teamCount} />
        )}
      </TeamSection>
      <TeamSection
        title="Recent games"
        note={
          cupFinal &&
          `The NBA Cup final (${cupFinal.date}) doesn't count toward the team's record.`
        }
        result={schedule}
        items={(data) => data.results}
        empty="No games played yet this season."
      >
        {(list) => (
          <GamesTable caption="Recent games" type="results" games={list} />
        )}
      </TeamSection>
      <TeamSection
        title="Upcoming games"
        result={schedule}
        items={(data) => data.upcoming}
        empty="No upcoming games scheduled."
      >
        {(list) => (
          <GamesTable caption="Upcoming games" type="upcoming" games={list} />
        )}
      </TeamSection>
    </>
  );
};

export default TeamLayout;
