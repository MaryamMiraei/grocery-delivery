import { Search } from "lucide-react";

const SearchBox = () => {
  return (
    <div className="flex h-[38px] min-w-[200px] grow items-center gap-2 rounded-full border border-[#e8dac7] bg-[#f5f1eb] px-4">
      <Search size={18} className="text-gray-500" />

      <input
        type="text"
        placeholder="Search for groceries..."
        aria-label="Search for groceries"
        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
      />
    </div>
  );
};

export default SearchBox;
