'use client';

import { formatCurrency } from '../lib/utils';

interface FilterSidebarProps {
  maxTuition: number;
  minRating: number;
  selectedLocation: string;
  selectedType: 'All' | 'Public' | 'Private';
  locations: string[];
  onFilterChange: (filters: {
    maxTuition?: number;
    minRating?: number;
    selectedLocation?: string;
    selectedType?: 'All' | 'Public' | 'Private';
  }) => void;
  onReset: () => void;
}

export default function FilterSidebar({
  maxTuition,
  minRating,
  selectedLocation,
  selectedType,
  locations,
  onFilterChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-full flex-shrink-0 md:w-64 rounded-3xl border border-zinc-200/60 bg-white p-6 shadow-sm dark:border-zinc-800/60 dark:bg-zinc-900/50">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
          Filters
        </h2>
        <button
          onClick={onReset}
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Reset All
        </button>
      </div>

      <div className="mt-6 space-y-6">
        {/* College Type */}
        <div>
          <label className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block mb-2">
            Institution Type
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['All', 'Public', 'Private'] as const).map((type) => (
              <button
                key={type}
                onClick={() => onFilterChange({ selectedType: type })}
                className={`py-2 text-xs font-semibold rounded-xl border text-center transition-all duration-200 ${
                  selectedType === type
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-zinc-700 border-zinc-250 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-300 dark:border-zinc-800 dark:hover:bg-zinc-800'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Max Tuition Slider */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
              Max Tuition
            </label>
            <span className="text-sm font-bold text-zinc-900 dark:text-zinc-50">
              {maxTuition >= 70000 ? 'Any' : formatCurrency(maxTuition)}
            </span>
          </div>
          <input
            type="range"
            min="10000"
            max="70000"
            step="5000"
            value={maxTuition}
            onChange={(e) => onFilterChange({ maxTuition: Number(e.target.value) })}
            className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] text-zinc-400 dark:text-zinc-500 mt-1">
            <span>$10k</span>
            <span>$40k</span>
            <span>$70k+</span>
          </div>
        </div>

        {/* Min Rating */}
        <div>
          <label className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block mb-2">
            Minimum Rating
          </label>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((rating) => (
              <button
                key={rating}
                onClick={() => onFilterChange({ minRating: rating })}
                className={`flex-1 py-1.5 rounded-xl border flex items-center justify-center gap-1 transition-all duration-200 ${
                  minRating === rating
                    ? 'bg-amber-500 border-amber-500 text-white shadow-sm'
                    : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                <span className="text-xs font-semibold">{rating}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`w-3.5 h-3.5 ${
                    minRating === rating ? 'text-white' : 'text-amber-500'
                  }`}
                >
                  <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.6 3.102-1.196 4.657c-.21.819.68 1.465 1.378 1.012L10 15.702l4.174 2.28c.698.453 1.588-.193 1.378-1.012l-1.196-4.657 3.6-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.83-4.401Z" clipRule="evenodd" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Location Dropdown */}
        <div>
          <label className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider block mb-2">
            Location
          </label>
          <select
            value={selectedLocation}
            onChange={(e) => onFilterChange({ selectedLocation: e.target.value })}
            className="block w-full py-2.5 px-3.5 text-sm text-zinc-900 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-200 dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-55"
          >
            <option value="All">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>
    </aside>
  );
}
