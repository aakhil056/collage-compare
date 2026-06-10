"use client";

interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <input
        type="text"
        placeholder="🔍 Search colleges by name or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          rounded-2xl
          border
          border-zinc-700
          bg-zinc-900
          px-6
          py-4
          text-lg
          text-white
          outline-none
          focus:border-blue-500
          transition
        "
      />
    </div>
  );
}
