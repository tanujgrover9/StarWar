import { useEffect, useState } from "react";
import type { Person } from "../types";

interface Filters {
  homeworld?: string;
  film?: string;
  species?: string;
}

export function usePeople(
  initialPage = 1,
  initialSearch = "",
  initialFilters: Filters = {}
) {
  const [people, setPeople] = useState<Person[]>([]);
  const [count, setCount] = useState(0); // ✅ Added count state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [search, setSearch] = useState(initialSearch);
  const [filters, setFilters] = useState<Filters>(initialFilters);

  useEffect(() => {
    const controller = new AbortController();

    const fetchPeople = async () => {
      try {
        setLoading(true);
        setError(null);

        let url = `https://swapi.dev/api/people/?page=${page}`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error("Failed to fetch characters");

        const data = await res.json();
        let filtered = data.results || [];

        // 🔍 Search by name (partial match)
        if (search.trim()) {
          const lower = search.toLowerCase();
          filtered = filtered.filter((p: any) =>
            p.name.toLowerCase().includes(lower)
          );
        }

        // 🪐 Apply filters
        if (filters.homeworld) {
          filtered = filtered.filter(
            (p: any) => p.homeworld === filters.homeworld
          );
        }
        if (filters.species) {
          filtered = filtered.filter(
            (p: any) => p.species && p.species[0] === filters.species
          );
        }
        if (filters.film) {
          filtered = filtered.filter(
            (p: any) => p.films && p.films.includes(filters.film)
          );
        }

        setPeople(filtered);
        setCount(data.count || 0); // ✅ Store total results count
      } catch (err: any) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPeople();
    return () => controller.abort();
  }, [page, search, filters]);

  return {
    people,
    count, 
    loading,
    error,
    page,
    setPage,
    search,
    setSearch,
    filters,
    setFilters,
  };
}
