import Head from "next/head";
import Link from "next/link";
import Navbar from "./Navbar";

// The frame every page shares: tab title, navbar and page width. `back` is an
// optional { href, label } link shown above the content.
const PageLayout = ({ title = "NBA Games", back, children }) => {
  return (
    <div className="min-h-screen font-sans text-white bg-black">
      <Head>
        <title>{title}</title>
      </Head>
      <div className="max-w-[1040px] mx-auto px-4 sm:px-8 lg:px-12 pb-24">
        <Navbar />
        {back && (
          <Link
            href={back.href}
            className="inline-flex items-center min-h-[44px] mt-8 text-[15px] text-indigo-400 transition duration-300 ease-in-out hover:text-white"
          >
            [ ← {back.label} ]
          </Link>
        )}
        {children}
      </div>
    </div>
  );
};

export default PageLayout;
