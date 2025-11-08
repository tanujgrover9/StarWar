import React, { useState, useEffect, useMemo } from "react";
import { CharacterCard } from "./CharacterCard";
import { CharacterModal } from "./CharacterModal";
import { Pagination } from "./Pagination";
import { SearchFilterBar } from "./SearchFilterBar";
import type { Person } from "../types";
import starwarsBanner from "../assets/bg.jpg";

interface SwapiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Person[];
}

interface CharacterListProps {
  showFavorites: boolean;
}

export const CharacterList: React.FC<CharacterListProps> = ({ showFavorites }) => {
  const [people, setPeople] = useState<Person[]>([]);
  const [filteredPeople, setFilteredPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({
    homeworld: "",
    species: "",
  });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Person | null>(null);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchAllCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        let allPeople: Person[] = [];
        let nextUrl: string | null = "https://swapi.dev/api/people/";
        while (nextUrl) {
          const res = await fetch(nextUrl);
          const data: SwapiResponse = await res.json();
          allPeople = [...allPeople, ...data.results];
          nextUrl = data.next;
        }
        setPeople(allPeople);
        setFilteredPeople(allPeople);
      } catch (err) {
        console.error(err);
        setError("⚠️ Failed to load characters. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllCharacters();
  }, []);

  useEffect(() => {
    if (showFavorites) {
      const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
      setFilteredPeople(favs);
    } else {
      setFilteredPeople(people);
    }
  }, [showFavorites, people]);

  const finalFiltered = useMemo(() => {
    return filteredPeople.filter((person) => {
      const matchesSearch = person.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesHomeworld = filters.homeworld
        ? person.homeworld === filters.homeworld
        : true;

      const matchesSpecies = filters.species
        ? person.species.length === 0 &&
          filters.species === "https://swapi.dev/api/species/1/"
          ? true
          : person.species.includes(filters.species)
        : true;

      return matchesSearch && matchesHomeworld && matchesSpecies;
    });
  }, [filteredPeople, search, filters]);

  const paginatedPeople = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return finalFiltered.slice(start, start + itemsPerPage);
  }, [finalFiltered, page]);

  const totalPages = Math.ceil(finalFiltered.length / itemsPerPage);

  useEffect(() => {
    setPage(1);
  }, [filters, search, showFavorites]);

  return (
   <div className="min-h-screen  relative">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.08),transparent_60%)] pointer-events-none" />
  <div className="absolute inset-0 bg-[url('/stars.png')] opacity-20 animate-pulse" />

  <div className="relative flex flex-col items-center justify-center text-center px-6 py-32 md:py-40 overflow-hidden">
    <img
      src={starwarsBanner}
      alt="Star Wars Banner"
      className="absolute inset-0 w-full h-full object-cover opacity-100 blur-[0px] scale-105"
    />

    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-slate-950/80 to-black/95" />

    <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-blue-700/20 via-transparent to-transparent rounded-full blur-[180px]" />

    <div className="relative z-10 max-w-4xl mt-4 md:mt-4 space-y-4">
      <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-tight">
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-white to-red-500 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] animate-gradient-x">
          Discover. Explore. Star Wars.
        </span>
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-300 font-light max-w-2xl mx-auto leading-relaxed">
        Step into a galaxy far, far away — where heroes rise, legends fall, and
        the Force binds all things.
      </p>

      <div className="mt-10 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(59,130,246,0.2)] hover:shadow-[0_0_60px_rgba(239,68,68,0.3)] transition-all duration-500 p-6 md:p-8 w-full max-w-4xl mx-auto">
        <SearchFilterBar
          search={search}
          setSearch={setSearch}
          onFilterChange={(f) => setFilters((prev) => ({ ...prev, ...f }))}
        />
      </div>
    </div>
  </div>

  <div className="max-w-7xl mx-auto px-4 md:px-8 mt-24">
    {loading && (
      <div className="flex justify-center items-center py-16 text-gray-400">
        <div className="w-10 h-10 border-4 border-gray-700 border-t-blue-500 rounded-full animate-spin mr-3" />
        Fetching data from the galaxy...
      </div>
    )}

    {error && (
      <div className="text-red-400 text-center py-10 font-semibold animate-pulse">
        {error}
      </div>
    )}

    {!loading && finalFiltered.length === 0 && (
      <div className="text-center py-10 text-gray-400 italic">
        No characters found in this galaxy.
      </div>
    )}

    <div
      className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 transition-all duration-700 ${
        loading ? "opacity-40 blur-[1px]" : "opacity-100"
      }`}
    >
      {paginatedPeople.map((p) => (
        <CharacterCard
          key={p.url}
          person={p}
          onClick={(person) => setSelected(person)}
        />
      ))}
    </div>

    {!showFavorites && (
      <div className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-800 pt-6">
        <Pagination
          page={page}
          setPage={setPage}
          hasNext={page < totalPages}
          hasPrev={page > 1}
        />
        <div className="text-sm text-gray-400">
          Total Characters:{" "}
          <span className="font-semibold text-blue-400">
            {finalFiltered.length}
          </span>
        </div>
      </div>
    )}
  </div>

  <CharacterModal person={selected} onClose={() => setSelected(null)} />
</div>

  );
};
