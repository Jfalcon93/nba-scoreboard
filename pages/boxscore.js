import { useRouter } from "next/router";
import PageLayout from "../components/PageLayout";
import BoxscoreLayout from "../components/boxscoreElements/BoxscoreLayout";
import { gameRefreshDelay } from "../utils/refresh";
import useAutoRefresh from "../utils/useAutoRefresh";

// A final boxscore never changes
const getDelay = (game) =>
  game.gameStatus === 3 ? null : gameRefreshDelay(game);

const Boxscore = () => {
  const router = useRouter();
  const { bid } = router.query;
  const url = bid ? `/api/boxscore/${encodeURIComponent(bid)}` : null;
  const { data, error, loading } = useAutoRefresh(url, getDelay);

  let content;
  if (router.isReady && !bid) {
    content = <p className="my-7">Game not found.</p>;
  } else if (loading || !router.isReady) {
    content = <p className="my-7">...loading</p>;
  } else if (!data) {
    content = (
      <p className="my-7">
        {error?.status === 404
          ? "Game not found."
          : "Unable to load boxscore. Try again later."}
      </p>
    );
  } else {
    content = <BoxscoreLayout game={data} />;
  }

  const title = data
    ? `${data.awayTeam.name} at ${data.homeTeam.name} | NBA Games`
    : undefined;

  return (
    <PageLayout title={title} back={{ href: "/", label: "scores" }}>
      {content}
    </PageLayout>
  );
};

export default Boxscore;
