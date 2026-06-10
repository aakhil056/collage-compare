"use client";

import { useState } from "react";
import Link from "next/link";
import { useCompare } from "@/context/CompareContext";
import { useAuth } from "@/context/AuthContext";
import { colleges } from "@/data/colleges";

export default function Navbar() {
  const { compareList } = useCompare();
  const { user, login, signup, logout, savedColleges, savedComparisons, removeComparison, toggleSaveCollege } = useAuth();

  // Dialog & Modal states
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Form Inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter a valid email!");
      return;
    }
    if (isSignUp) {
      if (!name) {
        alert("Please enter your name!");
        return;
      }
      signup(name, email);
    } else {
      login(email, "Mock User");
    }
    // Reset form & close
    setName("");
    setEmail("");
    setPassword("");
    setShowAuthModal(false);
  };

  const getCollegeName = (id: number) => {
    return colleges.find((c) => c.id === id)?.name || `College #${id}`;
  };

  return (
    <>
      <nav className="bg-black border-b border-zinc-800 px-6 py-4 sticky top-0 z-50 backdrop-blur-md bg-black/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-3xl font-extrabold text-white flex items-center gap-2 group">
            <span className="bg-gradient-to-tr from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-200">
              Campus Compass
            </span>
          </Link>

          <div className="flex items-center gap-8 text-white font-medium">
            <Link href="/" className="hover:text-blue-400 transition">
              Home
            </Link>
            <Link href="/colleges" className="hover:text-blue-400 transition">
              Colleges
            </Link>
            <Link href="/compare" className="hover:text-blue-400 transition">
              Compare ({compareList.length})
            </Link>
            <Link href="/predictor" className="hover:text-blue-400 transition text-yellow-450">
              Predictor 🎯
            </Link>

            {/* Auth section */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDashboard(!showDashboard)}
                  className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 hover:bg-zinc-855 transition font-bold"
                >
                  👤 {user.name.split(" ")[0]}
                </button>

                {/* Dashboard Dropdown */}
                {showDashboard && (
                  <div className="absolute right-0 mt-3 w-80 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-2xl z-50 text-sm">
                    <div className="flex justify-between items-center border-b border-zinc-800 pb-3 mb-4">
                      <div>
                        <p className="font-bold text-white">{user.name}</p>
                        <p className="text-xs text-zinc-500">{user.email}</p>
                      </div>
                      <button
                        onClick={logout}
                        className="text-xs text-red-400 hover:text-red-300 font-semibold"
                      >
                        Logout
                      </button>
                    </div>

                    {/* Saved Colleges list */}
                    <div className="mb-4">
                      <h4 className="font-bold text-zinc-400 mb-2 uppercase text-xs tracking-wider">
                        Saved Colleges ({savedColleges.length})
                      </h4>
                      {savedColleges.length === 0 ? (
                        <p className="text-xs text-zinc-650">No bookmarked colleges.</p>
                      ) : (
                        <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                          {savedColleges.map((id) => (
                            <div key={id} className="flex justify-between items-center gap-2">
                              <Link
                                href={`/college/${id}`}
                                className="text-xs text-blue-400 hover:text-blue-300 truncate"
                              >
                                {getCollegeName(id)}
                              </Link>
                              <button
                                onClick={() => toggleSaveCollege(id)}
                                className="text-[10px] text-zinc-500 hover:text-red-400"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Saved Comparisons list */}
                    <div>
                      <h4 className="font-bold text-zinc-400 mb-2 uppercase text-xs tracking-wider">
                        Saved Comparisons ({savedComparisons.length})
                      </h4>
                      {savedComparisons.length === 0 ? (
                        <p className="text-xs text-zinc-650">No saved comparisons.</p>
                      ) : (
                        <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                          {savedComparisons.map((ids, idx) => (
                            <div key={idx} className="flex justify-between items-center gap-2">
                              <span className="text-[10px] text-zinc-350 truncate">
                                {ids.map((id) => getCollegeName(id).split(" ")[0]).join(" vs ")}
                              </span>
                              <button
                                onClick={() => removeComparison(ids)}
                                className="text-[10px] text-zinc-500 hover:text-red-400"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-blue-600 hover:bg-blue-700 font-bold px-5 py-2 rounded-xl transition shadow-lg shadow-blue-600/20"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Modal Overlay */}
      {showAuthModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 max-w-md w-full rounded-3xl p-8 shadow-2xl relative">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white text-lg font-bold"
            >
              ✕
            </button>

            {/* Modal Title Tabs */}
            <div className="flex border-b border-zinc-800 mb-6">
              <button
                onClick={() => setIsSignUp(false)}
                className={`flex-1 pb-3 text-lg font-bold transition ${
                  !isSignUp ? "text-blue-500 border-b-2 border-blue-500" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsSignUp(true)}
                className={`flex-1 pb-3 text-lg font-bold transition ${
                  isSignUp ? "text-blue-500 border-b-2 border-blue-500" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Sign Up
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {isSignUp && (
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none text-sm transition"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none text-sm transition"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none text-sm transition"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition mt-6 shadow-lg shadow-blue-600/20"
              >
                {isSignUp ? "Create Account" : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
