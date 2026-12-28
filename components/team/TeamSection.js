import SectionHeading from "../SectionHeading";

// One block of the team page. Each loads separately, so one failing leaves the
// others in place. `result` comes from useAutoRefresh, `items` picks the list
// to show from its data, and children(items) renders it.
const TeamSection = ({ title, note, result, items, empty, children }) => {
  const { data, loading } = result;
  const list = data ? items(data) : [];

  let content;
  if (loading) {
    content = <p className="text-sm text-zinc-400">...loading</p>;
  } else if (!data) {
    content = (
      <p className="text-sm text-zinc-400">
        Unable to load this section. Try again later.
      </p>
    );
  } else if (list.length < 1) {
    content = <p className="text-sm text-zinc-400">{empty}</p>;
  } else {
    content = (
      <>
        {children(list)}
        {note && <p className="mt-3 text-[13px] text-zinc-400">{note}</p>}
      </>
    );
  }

  return (
    <section className="mt-12">
      <SectionHeading className="mb-3">{title}</SectionHeading>
      {content}
    </section>
  );
};

export default TeamSection;
