const Header = ({ toggleCardBuilderType, cardBuilderType }) => {
  return (
    <div className="flex flex-row items-end justify-end gap-4 pt-4 pr-4 absolute top-0 right-0 z-10">
      <div
        onClick={() => toggleCardBuilderType(0)}
        className={
          "whitespace-nowrap cursor-pointer select-none text-neutral-900 bg-white border border-neutral-300 font-medium rounded-xl text-sm px-5 py-2.5 dark:bg-neutral-800 dark:text-white dark:border-neutral-600 shadow-xl " +
          (cardBuilderType === 0
            ? "!bg-neutral-300 !text-neutral-900 dark:!bg-blue-600 dark:!text-white"
            : "")
        }
      >
        Double Jinx Technique
      </div>
    </div>
  );
};

export default Header;
