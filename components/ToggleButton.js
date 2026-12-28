// One option in a row of choices; the selected one is underlined
const ToggleButton = ({ selected, onClick, children }) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`min-h-[44px] px-3 text-[15px] text-indigo-400 transition duration-300 ease-in-out hover:text-white ${
        selected ? "underline decoration-2 underline-offset-4" : ""
      }`}
    >
      [ {children} ]
    </button>
  );
};

export default ToggleButton;
