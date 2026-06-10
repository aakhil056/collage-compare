'use client';

import Link from 'next/link';

type College = {
  id: number;
  name: string;
  location: string;
  fees: string;
  rating: number;
  image: string;
  acceptanceRate?: string;
  placement?: string;
};

interface CompareTableProps {
  colleges: College[];
  onRemove: (id: number) => void;
}

export default function CompareTable({ colleges, onRemove }: CompareTableProps) {
  if (colleges.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-700 p-12 text-center">
        <h3 className="text-sm font-semibold text-white">No colleges selected</h3>
        <p className="mt-1 text-sm text-zinc-400">
          Add colleges from the homepage to compare them.
        </p>
        <div className="mt-6">
          <Link
            href="/colleges"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all duration-200"
          >
            Browse Colleges
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-zinc-850 bg-zinc-900/50 shadow-sm">
      <table className="w-full border-collapse text-left text-sm text-zinc-400">
        <thead>
          <tr className="border-b border-zinc-800 bg-zinc-950/20">
            <th className="px-6 py-6 font-bold text-white w-1/4">Comparison Metric</th>
            {colleges.map((college) => (
              <th key={college.id} className="px-6 py-6 font-semibold w-1/4">
                <div className="flex flex-col gap-3">
                  <div className="relative h-28 w-full overflow-hidden rounded-2xl bg-zinc-800 shadow-sm">
                    <img
                      src={college.image}
                      alt={college.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => onRemove(college.id)}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-zinc-950/90 hover:bg-zinc-950 text-zinc-400 hover:text-white shadow-sm transition-colors duration-200"
                      title="Remove from comparison"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div>
                    <Link
                      href={`/college/${college.id}`}
                      className="font-bold text-white hover:text-blue-400 text-sm line-clamp-1 block transition-colors duration-150"
                    >
                      {college.name}
                    </Link>
                    <span className="text-xs text-zinc-500">{college.location}</span>
                  </div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800">
          {/* Rating Row */}
          <tr>
            <td className="px-6 py-4 font-semibold text-white bg-zinc-950/5">Rating</td>
            {colleges.map((college) => (
              <td key={college.id} className="px-6 py-4">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white">⭐ {college.rating}</span>
                </div>
              </td>
            ))}
          </tr>

          {/* Tuition Row */}
          <tr>
            <td className="px-6 py-4 font-semibold text-white bg-zinc-950/5">Fees</td>
            {colleges.map((college) => (
              <td key={college.id} className="px-6 py-4 font-bold text-white">
                {college.fees}
              </td>
            ))}
          </tr>

          {/* Acceptance Rate Row */}
          <tr>
            <td className="px-6 py-4 font-semibold text-white bg-zinc-950/5">Acceptance Rate</td>
            {colleges.map((college) => (
              <td key={college.id} className="px-6 py-4 text-white">
                {college.acceptanceRate || 'N/A'}
              </td>
            ))}
          </tr>

          {/* Placement Row */}
          <tr>
            <td className="px-6 py-4 font-semibold text-white bg-zinc-950/5">Placement</td>
            {colleges.map((college) => (
              <td key={college.id} className="px-6 py-4 text-white">
                {college.placement || 'N/A'}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
