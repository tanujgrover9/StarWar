import React, { useState } from "react";
import { Search, Globe2, Dna,  XCircle } from "lucide-react";

interface SearchFilterBarProps {
  search: string;
  setSearch: (value: string) => void;
  onFilterChange: (filters: Record<string, string>) => void;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  search,
  setSearch,
  onFilterChange,
}) => {
  const [filters, setFilters] = useState({
    homeworld: "",
    species: "",
  });

  const handleFilterChange = (type: string, value: string) => {
    const newFilters = { ...filters, [type]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    setSearch("");
    const resetFilters = { homeworld: "", species: "" };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="w-full flex flex-wrap md:flex-nowrap items-center justify-between gap-4 bg-white border border-gray-200 rounded-2xl shadow-sm p-4 transition-all duration-300 hover:shadow-md">
     

      <div className="relative flex-1 min-w-[220px]">
        <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search characters..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent hover:bg-white transition-all"
        />
      </div>

      <div className="relative flex-1 min-w-[160px]">
        <Globe2 className="absolute left-3 top-2.5 text-gray-400 w-5 h-5 pointer-events-none" />
        <select
          value={filters.homeworld}
          onChange={(e) => handleFilterChange("homeworld", e.target.value)}
          className="w-full pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:bg-white transition-all appearance-none"
        >
          <option value="">All Homeworlds</option>
          <option value="https://swapi.dev/api/planets/1/">Tatooine</option>
          <option value="https://swapi.dev/api/planets/2/">Alderaan</option>
          <option value="https://swapi.dev/api/planets/8/">Naboo</option>
        </select>
      </div>

      <div className="relative flex-1 min-w-[160px]">
        <Dna className="absolute left-3 top-2.5 text-gray-400 w-5 h-5 pointer-events-none" />
        <select
          value={filters.species}
          onChange={(e) => handleFilterChange("species", e.target.value)}
          className="w-full pl-10 pr-8 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 hover:bg-white transition-all appearance-none"
        >
          <option value="">All Species</option>
          <option value="https://swapi.dev/api/species/1/">Human</option>
          <option value="https://swapi.dev/api/species/2/">Droid</option>
        </select>
      </div>

      <button
        onClick={handleReset}
        className="px-5 py-2.5 flex items-center justify-center gap-2 rounded-xl bg-indigo-600 text-white font-medium text-sm hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-sm hover:shadow-md whitespace-nowrap"
      >
        <XCircle className="w-4 h-4" />
        Reset
      </button>
    </div>
  );
};
