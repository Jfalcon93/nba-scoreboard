import { useRouter } from "next/router";
import Head from "next/head";
import Link from "next/link";
import Navbar from "../components/Navbar";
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
    <div className="min-h-screen font-sans text-white bg-black">
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>NBA Games</title>
      </Head>
      <div className="max-w-[1040px] mx-auto px-4 sm:px-8 lg:px-12 pb-24">
        <Navbar />
        <Link
          href="/standings"
          className="inline-flex items-center min-h-[44px] mt-8 text-[15px] text-indigo-400 transition duration-300 ease-in-out hover:text-white"
        >
          [ ← standings ]
        </Link>
        {content}
      </div>
    </div>
  );
};

export default Team;
