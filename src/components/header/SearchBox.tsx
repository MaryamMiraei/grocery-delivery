import { Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

const SearchBox = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const searchValue = search.trim();

    if (!searchValue) return;

    navigate(`/search?q=${encodeURIComponent(searchValue)}`);
  };
  return (
    <form
      onSubmit={handleSearch}
      className="flex h-[38px] min-w-[200px] grow items-center gap-2 rounded-full border border-[#e8dac7] bg-[#f5f1eb] px-4"
    >
      <Search size={18} className="text-gray-500" />

      <input
        placeholder="Search for groceries..."
        aria-label="Search for groceries"
        className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
    </form>
  );
};

export default SearchBox;
