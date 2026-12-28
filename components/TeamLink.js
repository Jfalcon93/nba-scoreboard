import Link from "next/link";
import { isNbaTeam } from "../utils/utils";

// Links to a team's page. All-Star and exhibition teams don't have one, so
// they render as plain content. Pass underline={false} when the content
// underlines just part of itself on hover.
const TeamLink = ({ teamId, className = "", underline = true, children }) => {
  if (!isNbaTeam(teamId)) {
    return <span className={className}>{children}</span>;
  }
  return (
    <Link
      href={{ pathname: "/team", query: { id: teamId } }}
      className={`${className} transition-opacity duration-300 hover:opacity-80 ${
        underline ? "underline-offset-4 hover:underline" : ""
      }`}
    >
      {children}
    </Link>
  );
};

export default TeamLink;
