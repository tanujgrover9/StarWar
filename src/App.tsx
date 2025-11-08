import React, { useState,  } from "react";
import { CharacterList } from "./components/CharacterList";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import logoImg from "./assets/logo.png";
import { Heart, User } from "lucide-react";

const LoginPanel: React.FC = () => {
  const { token, login, logout } = useAuth();
  const [user, setUser] = React.useState("");
  const [pass, setPass] = React.useState("");
  const [err, setErr] = React.useState<string | null>(null);
  const [expanded, setExpanded] = React.useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const ok = await login(user, pass);
    if (!ok) setErr("Invalid credentials. Try user / password");
    else setErr(null);
  }

  if (token) {
    return (
      <div className="flex items-center gap-3 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30 shadow-md">
        <div className="flex items-center gap-2 text-emerald-400 font-medium">
          <User className="w-5 h-5" />
          Logged in
        </div>
        <button
          onClick={logout}
          className="px-3 py-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="relative">
      {!expanded ? (
        <button
          onClick={() => setExpanded(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md backdrop-blur-lg"
        >
          Login
        </button>
      ) : (
        <form
          onSubmit={submit}
          className="absolute right-0 top-0 bg-white/20 backdrop-blur-xl border border-white/40 rounded-2xl p-4 flex flex-col sm:flex-row gap-2 sm:items-center z-50 shadow-lg animate-fadeIn"
        >
          <input
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="Username"
            className="px-3 py-2 border border-white/30 bg-white/10 text-white placeholder-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
          <input
            type="password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Password"
            className="px-3 py-2 border border-white/30 bg-white/10 text-white placeholder-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-gradient-to-r from-gray-900 to-gray-700 text-white rounded-xl hover:from-gray-800 hover:to-black transition-all text-sm"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className="text-gray-300 hover:text-white text-sm font-medium"
          >
            Cancel
          </button>
          {err && <div className="text-red-400 text-sm mt-1">{err}</div>}
        </form>
      )}
    </div>
  );
};

export const App: React.FC = () => {
  const [showFavorites, setShowFavorites] = useState(false);

  return (
    <AuthProvider>
      <div className="relative min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.1),transparent_70%)] pointer-events-none"></div>

        <header className="absolute top-8 left-1/2 -translate-x-1/2 z-50 w-[85%]">
          <div className="bg-white/10 backdrop-blur-2xl border border-white/30 shadow-[0_4px_25px_rgba(255,255,255,0.15)] rounded-3xl px-8 py-4 flex items-center justify-between gap-6 hover:bg-white/15 transition-all">
            <div className="flex items-center gap-3 group">
              <img
                src={logoImg}
                alt="Star Wars Logo"
                className="w-28 h-16 object-contain rounded-lg transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.7)]"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFavorites((prev) => !prev)}
                className={`p-3 rounded-full border border-white/30 backdrop-blur-md ${
                  showFavorites ? "bg-pink-500/30" : "bg-white/10"
                } hover:bg-pink-500/40 transition-all`}
                title="View Favorites"
              >
                <Heart
                  size={22}
                  className={`transition-all ${
                    showFavorites
                      ? "text-pink-400 fill-pink-400"
                      : "text-white/70"
                  }`}
                />
              </button>
              <LoginPanel />
            </div>
          </div>
        </header>

        <main className="relative z-10 pt-0">
          <CharacterList showFavorites={showFavorites} />
        </main>
      </div>
    </AuthProvider>
  );
};
