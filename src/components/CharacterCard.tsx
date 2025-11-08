import React, { useEffect, useState } from "react";
import type { Person } from "../types";
import { Heart } from "lucide-react";

const speciesTheme: Record<
  string,
  { bg: string; glow: string; accent: string; ring: string }
> = {
  human: {
    bg: "from-slate-900 to-blue-950",
    glow: "from-blue-500/40 to-cyan-400/30",
    accent: "text-blue-400",
    ring: "ring-blue-400/40",
  },
  droid: {
    bg: "from-black to-rose-950",
    glow: "from-red-500/40 to-rose-500/30",
    accent: "text-rose-400",
    ring: "ring-rose-400/40",
  },
  wookiee: {
    bg: "from-stone-900 to-amber-950",
    glow: "from-amber-500/40 to-yellow-400/20",
    accent: "text-amber-400",
    ring: "ring-amber-400/40",
  },
  twiilek: {
    bg: "from-indigo-900 to-fuchsia-950",
    glow: "from-fuchsia-500/40 to-purple-500/30",
    accent: "text-fuchsia-400",
    ring: "ring-fuchsia-400/40",
  },
  default: {
    bg: "from-slate-900 to-slate-950",
    glow: "from-slate-600/40 to-slate-500/20",
    accent: "text-slate-300",
    ring: "ring-slate-400/40",
  },
};

interface Props {
  person: Person;
  onClick: (p: Person) => void;
}

export const CharacterCard: React.FC<Props> = ({ person, onClick }) => {
  const [imageUrl, setImageUrl] = useState("");
  const [isFav, setIsFav] = useState(false);

  // Load favs from localStorage
  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFav(favs.some((f: any) => f.name === person.name));
  }, [person.name]);

  const toggleFav = (e: React.MouseEvent) => {
    e.stopPropagation();
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
    let updated;
    if (isFav) {
      updated = favs.filter((f: any) => f.name !== person.name);
    } else {
      updated = [...favs, person];
    }
    localStorage.setItem("favorites", JSON.stringify(updated));
    setIsFav(!isFav);
  };

  useEffect(() => {
    const seed = encodeURIComponent(person.name);
    setImageUrl(`https://picsum.photos/seed/${seed}/600/400`);
  }, [person.name]);

  const speciesKey = person.species.length
    ? person.species[0].split("/").slice(-2, -1)[0].toLowerCase()
    : "human";

  const { bg, glow, accent, ring } =
    speciesTheme[speciesKey] || speciesTheme.default;

  return (
    <div
      onClick={() => onClick(person)}
      className={`relative flex flex-col md:flex-row items-center overflow-hidden rounded-2xl 
      bg-gradient-to-br ${bg} shadow-xl border border-white/10 
      hover:shadow-[0_0_35px_-10px_rgba(255,255,255,0.2)] 
      transition-all duration-500 group cursor-pointer`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-r ${glow} opacity-25 blur-2xl`}
      />

      <div className="relative z-10 flex-1 flex flex-col justify-between p-6 md:p-8 backdrop-blur-sm bg-black/20 w-full h-full">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`text-2xl font-bold tracking-wide ${accent} group-hover:text-white transition-all`}
            >
              {person.name}
            </h3>
            <button
              onClick={toggleFav}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all"
            >
              <Heart
                size={18}
                className={`transition-all ${
                  isFav ? "text-pink-500 fill-pink-500" : "text-pink-400"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full overflow-hidden ring-4 ${ring}`}>
              <img src={imageUrl} alt={person.name} className="object-cover w-full h-full" />
            </div>

            <div>
              <p className="text-sm text-gray-400 italic">
                {person.species.length ? "Known Species" : "Unknown Species"}
              </p>
              <p className="text-xs text-gray-500">
                Data Source: Galactic Registry
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between border-b border-slate-700/40 pb-2">
              <span className="text-gray-400">Homeworld:</span>
              <span className="font-medium text-gray-100">
                {person.homeworld?.split("/").slice(-2, -1)[0] || "Unknown"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Gender:</span>
              <span className="capitalize text-gray-100">
                {person.gender || "Unknown"}
              </span>
            </div>
          </div>
        </div>

        <button
          className={`mt-6 w-full py-2 rounded-xl text-white font-semibold bg-gradient-to-r ${glow} hover:opacity-90 transition-all duration-300`}
        >
          View Character
        </button>
      </div>
    </div>
  );
};
