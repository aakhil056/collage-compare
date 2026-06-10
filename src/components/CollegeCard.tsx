'use client';

import Link from 'next/link';
import { useCompare } from '@/context/CompareContext';
import { useAuth } from '@/context/AuthContext';

type College = {
  id: number;
  name: string;
  location: string;
  fees: string;
  rating: number;
  image: string;
};

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  const { id, name, location, fees, rating, image } = college;
  const { addToCompare, compareList, removeFromCompare } = useCompare();
  const { toggleSaveCollege, isCollegeSaved, user } = useAuth();

  const isCompared = compareList.includes(id);
  const isSaved = isCollegeSaved(id);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isCompared) {
      removeFromCompare(id);
    } else {
      addToCompare(id);
    }
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleSaveCollege(id);
  };

  return (
    <div className="rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 hover:border-blue-500 hover:-translate-y-2 transition duration-300 shadow-xl flex flex-col h-full group">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-zinc-800">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Save/Bookmark button */}
        {user && (
          <button
            onClick={handleSaveClick}
            className={`absolute top-4 right-4 p-2 rounded-xl backdrop-blur-md transition-all duration-200 border ${
              isSaved
                ? 'bg-amber-500 border-amber-500 text-white shadow-lg shadow-amber-500/20'
                : 'bg-black/40 border-white/10 text-white/80 hover:text-white hover:bg-black/60'
            }`}
            title={isSaved ? "Saved" : "Save College"}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={2}
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-2">
          <span className="bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-yellow-500/20">
            ⭐ {rating}
          </span>
          <span className="text-blue-400 font-semibold text-sm">
            {fees}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mt-4 line-clamp-1">
          {name}
        </h3>

        <p className="text-zinc-400 mt-2 text-sm flex items-center gap-1.5">
          <span>📍</span> {location}
        </p>

        {/* Actions */}
        <div className="mt-8 flex gap-3 w-full">
          <Link
            href={`/college/${id}`}
            className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-center py-3 font-semibold transition"
          >
            View Details
          </Link>

          <button
            onClick={handleCompareClick}
            className={`px-4 rounded-xl transition border font-semibold flex items-center justify-center ${
              isCompared
                ? "bg-green-600 border-green-600 text-white hover:bg-green-700"
                : "border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            }`}
            title={isCompared ? "Remove from Compare" : "Add to Compare"}
          >
            {isCompared ? "✓" : "⚖️"}
          </button>
        </div>
      </div>
    </div>
  );
}
