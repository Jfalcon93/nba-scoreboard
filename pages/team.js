import { useRouter } from "next/router";
import PageLayout from "../components/PageLayout";
import TeamLayout from "../components/team/TeamLayout";
import { isNbaTeam } from "../utils/utils";

const Team = () => {
  const router = useRouter();
  const { id } = router.query;

  let content;
  if (!router.isReady) {
    content = <p className="my-7">...loading</p>;
  } else if (!isNbaTeam(id)) {
    content = <p className="my-7">Team not found.</p>;
  } else {
    // The key collapses the game tables again when moving to another team
    content = <TeamLayout key={id} teamId={id} />;
  }

  return (
    <PageLayout back={{ href: "/standings", label: "standings" }}>
      {content}
    </PageLayout>
  );
};

export default Team;
