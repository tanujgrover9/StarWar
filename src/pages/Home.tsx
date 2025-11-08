import { useState } from 'react'
import { usePeople } from '../hooks/usePeople'
import { SearchFilterBar } from '../components/SearchFilterBar'
import { CharacterCard } from '../components/CharacterCard'
import type { Person } from '../types'

export const Home = () => {
  const [page] = useState(1)
  const [search, setSearch] = useState('')
  const [filters, setFilters] = useState({})
  const { people, loading, error } = usePeople(page, search, filters)

  return (
    <section className="p-6">
      <SearchFilterBar search={search} setSearch={setSearch} onFilterChange={setFilters} />

      {loading && <p>Loading characters...</p>}
      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {people.map((p) => (
          <CharacterCard
            key={p.name}
            person={p}
            onClick={(person: Person) => console.log('Clicked:', person.name)}
          />
        ))}
      </div>
    </section>
  )
}
