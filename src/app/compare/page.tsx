"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useCompare } from "@/context/CompareContext";
import { useAuth } from "@/context/AuthContext";
import colleges from "@/data/colleges";

export default function ComparePage() {
  const { compareList, removeFromCompare, setCompareList } = useCompare();
  const { user, saveComparison, savedComparisons, removeComparison } = useAuth();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const selectedColleges = colleges.filter((college) =>
    compareList.includes(college.id)
  );

  const handleSaveClick = () => {
    if (compareList.length < 2) {
      alert("Please select at least 2 colleges to save a comparison.");
      return;
    }
    saveComparison(compareList);
  };

  const getCollegeName = (id: number) => {
    return colleges.find((c) => c.id === id)?.name || `College #${id}`;
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-5xl font-extrabold tracking-tight">
            Compare Colleges
          </h1>
          <p className="text-zinc-400 mt-2 text-base">
            Analyze tuition fees, rankings, admission benchmarks, and job placement statistics side-by-side.
          </p>
        </div>

        {/* Action button */}
        {isMounted && user && compareList.length >= 2 && (
          <button
            onClick={handleSaveClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-lg shadow-blue-600/20"
          >
            💾 Save this Comparison
          </button>
        )}
      </section>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-8">
        
        {/* Table/Content column */}
        <div className="lg:col-span-3 space-y-6">
          {selectedColleges.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-800 p-12 text-center h-[300px]">
              <div className="text-4xl mb-4">⚖️</div>
              <h3 className="text-xl font-bold text-white">No colleges selected</h3>
              <p className="text-zinc-500 mt-2 text-sm max-w-sm">
                Add at least 2 colleges from the directory catalog to compare them.
              </p>
              <Link
                href="/colleges"
                className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-xl font-semibold transition"
              >
                Browse Colleges
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-900/40 shadow-sm">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm text-zinc-400">
                <thead>
                  <tr className="bg-zinc-900 border-b border-zinc-800">
                    <th className="p-6 border-r border-zinc-850 font-bold text-white w-1/4">Comparison Features</th>
                    {selectedColleges.map((college) => (
                      <th key={college.id} className="p-6 border-r border-zinc-850 text-center w-1/4">
                        <img
                          src={college.image}
                          alt={college.name}
                          className="w-32 h-24 object-cover mx-auto rounded-2xl mb-3 shadow-md border border-zinc-800"
                        />
                        <p className="font-bold text-white text-sm line-clamp-1">{college.name}</p>
                        <p className="text-xs text-zinc-500 mt-0.5">📍 {college.location.split(",")[0]}</p>
                        <button
                          onClick={() => removeFromCompare(college.id)}
                          className="mt-3 text-red-400 hover:text-red-350 text-xs font-semibold"
                        >
                          Remove
                        </button>
                      </th>
                    ))}
                    {/* Empty placeholder columns to fill up to 3 */}
                    {Array.from({ length: Math.max(0, 3 - selectedColleges.length) }).map((_, idx) => (
                      <th key={`empty-${idx}`} className="p-6 border-r border-zinc-850 text-center w-1/4">
                        <div className="h-24 flex items-center justify-center border border-dashed border-zinc-800 rounded-2xl text-xs text-zinc-650">
                          <Link href="/colleges" className="hover:underline">
                            + Add College
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  <tr>
                    <td className="p-4 border-r border-zinc-850 font-bold text-white bg-zinc-950/20">Rating</td>
                    {selectedColleges.map((c) => (
                      <td key={c.id} className="p-4 border-r border-zinc-850 text-center text-white font-semibold">
                        ⭐ {c.rating}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedColleges.length) }).map((_, idx) => (
                      <td key={`empty-cell-1-${idx}`} className="p-4 border-r border-zinc-850" />
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 border-r border-zinc-850 font-bold text-white bg-zinc-950/20">Tuition Fees</td>
                    {selectedColleges.map((c) => (
                      <td key={c.id} className="p-4 border-r border-zinc-850 text-center font-bold text-blue-450">
                        {c.fees}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedColleges.length) }).map((_, idx) => (
                      <td key={`empty-cell-2-${idx}`} className="p-4 border-r border-zinc-850" />
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 border-r border-zinc-850 font-bold text-white bg-zinc-950/20">Location</td>
                    {selectedColleges.map((c) => (
                      <td key={c.id} className="p-4 border-r border-zinc-850 text-center text-zinc-300">
                        {c.location}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedColleges.length) }).map((_, idx) => (
                      <td key={`empty-cell-3-${idx}`} className="p-4 border-r border-zinc-850" />
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 border-r border-zinc-850 font-bold text-white bg-zinc-950/20">Acceptance Rate</td>
                    {selectedColleges.map((c) => (
                      <td key={c.id} className="p-4 border-r border-zinc-850 text-center text-zinc-300">
                        {c.acceptanceRate}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedColleges.length) }).map((_, idx) => (
                      <td key={`empty-cell-4-${idx}`} className="p-4 border-r border-zinc-850" />
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 border-r border-zinc-850 font-bold text-white bg-zinc-950/20">Job Placement</td>
                    {selectedColleges.map((c) => (
                      <td key={c.id} className="p-4 border-r border-zinc-850 text-center text-green-400 font-semibold">
                        {c.placement}
                      </td>
                    ))}
                    {Array.from({ length: Math.max(0, 3 - selectedColleges.length) }).map((_, idx) => (
                      <td key={`empty-cell-5-${idx}`} className="p-4 border-r border-zinc-850" />
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Saved Comparisons Sidebar */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 h-fit">
          <h3 className="text-lg font-bold text-white mb-4">Saved Comparisons</h3>
          
          {!isMounted || !user ? (
            <p className="text-zinc-500 text-xs italic">
              Sign in to view and manage your saved comparison history.
            </p>
          ) : savedComparisons.length === 0 ? (
            <p className="text-zinc-650 text-xs italic">
              No comparisons saved yet.
            </p>
          ) : (
            <div className="space-y-3.5">
              {savedComparisons.map((ids, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 border border-zinc-850/80 rounded-2xl p-4 flex flex-col gap-2 hover:border-blue-500 transition duration-200"
                >
                  <div className="flex justify-between items-start gap-1">
                    <div className="text-xs font-semibold text-zinc-300 pr-2 leading-tight">
                      {ids.map((id) => getCollegeName(id).split(" ")[0]).join(" vs ")}
                    </div>
                    <button
                      onClick={() => removeComparison(ids)}
                      className="text-zinc-550 hover:text-red-400 text-xs font-bold"
                    >
                      ✕
                    </button>
                  </div>
                  <button
                    onClick={() => setCompareList(ids)}
                    className="w-full py-2 bg-zinc-900 hover:bg-zinc-850 rounded-xl text-[10px] font-bold text-blue-400 border border-zinc-800 transition"
                  >
                    Load Comparison
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

    </main>
  );
}
