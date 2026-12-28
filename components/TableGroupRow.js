// Keeps a table's first column in view while the rest scrolls sideways
export const stickyCell = "sticky left-0 bg-black";

// A heading row inside a table, like "Playoffs" or "Bench"
const TableGroupRow = ({ label, colSpan }) => (
  <tr>
    <th
      colSpan={colSpan}
      scope="colgroup"
      className={`${stickyCell} pt-4 pb-1.5 text-left text-xs font-semibold uppercase tracking-[0.08em] text-zinc-400`}
    >
      {label}
    </th>
  </tr>
);

export default TableGroupRow;
