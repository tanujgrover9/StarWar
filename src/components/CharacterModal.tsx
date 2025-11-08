import React, { useEffect, useState } from "react"
import type { Person, Planet } from "../types"
import { fetchPlanet, fetchSpeciesName } from "../api"
import { Loader2 } from "lucide-react"

interface Props {
  person: Person | null
  onClose: () => void
}

export const CharacterModal: React.FC<Props> = ({ person, onClose }) => {
  const [planet, setPlanet] = useState<Planet | null>(null)
  const [speciesName, setSpeciesName] = useState("Human")
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    if (!person) return
    let mounted = true
    setLoading(true)
    setErr(null)
    setPlanet(null)
    setSpeciesName("Human")

    const timeout = setTimeout(() => {
      if (mounted && !planet) {
        setErr("Planet info unavailable (timeout)")
        setLoading(false)
      }
    }, 6000)

    fetchPlanet(person.homeworld)
      .then((p) => mounted && setPlanet(p))
      .catch(() => mounted && setErr("Failed to load planet info"))
      .finally(() => mounted && setLoading(false))

    if (person.species && person.species.length > 0) {
      fetchSpeciesName(person.species[0])
        .then((n) => mounted && setSpeciesName(n))
        .catch(() => mounted && setSpeciesName("Unknown"))
    }

    return () => {
      mounted = false
      clearTimeout(timeout)
    }
  }, [person])

  if (!person) return null

  const heightMeters =
    Number(person.height) > 0
      ? `${(Number(person.height) / 100).toFixed(2)} m`
      : "Unknown"
  const massKg =
    person.mass && person.mass !== "unknown" ? `${person.mass} kg` : "Unknown"
  const created = new Date(person.created)
  const formattedDate = `${String(created.getDate()).padStart(2, "0")}-${String(
    created.getMonth() + 1
  ).padStart(2, "0")}-${created.getFullYear()}`

  const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(
    person.name.replace(/\s+/g, "-").toLowerCase()
  )}/800/400`

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-[90%] max-w-2xl rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-black border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.7)] transition-all duration-300 hover:shadow-[0_25px_80px_rgba(255,255,255,0.05)]">
        <div className="relative h-64 overflow-hidden">
          <img
            src={imageUrl}
            alt={person.name}
            className="w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-110"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/fallback.jpg"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 backdrop-blur-md border border-white/20 transition-all"
          >
            ✕
          </button>

          <div className="absolute bottom-6 left-6 text-white drop-shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
              {person.name}
            </h2>
            <p className="text-gray-300 text-sm mt-1">{speciesName}</p>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-300">
          <div>
            <h3 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1">
              Character Info
            </h3>
            <div className="space-y-1 text-sm">
              <p>
                <strong className="text-gray-100">Height:</strong> {heightMeters}
              </p>
              <p>
                <strong className="text-gray-100">Mass:</strong> {massKg}
              </p>
              <p>
                <strong className="text-gray-100">Birth Year:</strong>{" "}
                {person.birth_year}
              </p>
              <p>
                <strong className="text-gray-100">Added On:</strong>{" "}
                {formattedDate}
              </p>
              <p>
                <strong className="text-gray-100">Films:</strong>{" "}
                {person.films.length}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-2 border-b border-white/10 pb-1">
              Homeworld
            </h3>
            {loading && (
              <div className="flex items-center gap-2 text-gray-400">
                <Loader2 className="w-4 h-4 animate-spin" /> Loading...
              </div>
            )}
            {err && <p className="text-red-400">{err}</p>}
            {planet && (
              <div className="space-y-1 text-sm animate-fadeIn">
                <p>
                  <strong className="text-gray-100">Name:</strong> {planet.name}
                </p>
                <p>
                  <strong className="text-gray-100">Terrain:</strong>{" "}
                  {planet.terrain}
                </p>
                <p>
                  <strong className="text-gray-100">Climate:</strong>{" "}
                  {planet.climate}
                </p>
                <p>
                  <strong className="text-gray-100">Population:</strong>{" "}
                  {planet.population}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="px-6 pb-6 flex justify-between items-center">
         
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-medium bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md hover:from-indigo-400 hover:to-purple-500 transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
