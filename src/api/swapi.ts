export const fetchPeople = async (page = 1, search = '') => {
  try {
    const url = search
      ? `https://swapi.dev/api/people/?search=${search}`
      : `https://swapi.dev/api/people/?page=${page}`
    const res = await fetch(url)
    if (!res.ok) throw new Error('Failed to fetch people')
    return await res.json()
  } catch (err) {
    console.error('Error fetching people:', err)
    throw err
  }
}

export const fetchHomeworld = async (url: string) => {
  const res = await fetch(url)
  return await res.json()
}

export const fetchSpecies = async (url: string) => {
  const res = await fetch(url)
  return await res.json()
}
