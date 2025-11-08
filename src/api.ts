// api.ts
const CORS_PROXY = "https://api.allorigins.win/raw?url=";

async function safeFetch(url: string) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Fetch failed");
    return await res.json();
  } catch (err) {
    console.warn(" Direct fetch failed, retrying with proxy:", url);
    const proxied = await fetch(CORS_PROXY + encodeURIComponent(url));
    if (!proxied.ok) throw new Error("Failed to fetch with proxy");
    return await proxied.json();
  }
}

export async function fetchPlanet(url: string) {
  if (!url) throw new Error("No planet URL provided");
  try {
    return await safeFetch(url);
  } catch (error) {
    console.error(" Planet fetch error:", error);
    throw new Error("Failed to load planet info");
  }
}

export async function fetchSpeciesName(url: string) {
  if (!url) return "Unknown";
  try {
    const data = await safeFetch(url);
    return data.name || "Unknown";
  } catch (error) {
    console.error("🧬 Species fetch error:", error);
    return "Unknown";
  }
}
