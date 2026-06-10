"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import FilterSidebar from "@/components/FilterSidebar";
import CollegeCard from "@/components/CollegeCard";
import { colleges } from "@/data/colleges";
import { useCompare } from "@/context/CompareContext";

export default function CollegesPage() {
  const [search, setSearch] = useState("");
  const [maxTuition, setMaxTuition] = useState(70000);
  const [minRating, setMinRating] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedType, setSelectedType] = useState<"All" | "Public" | "Private">("All");
  const [limit, setLimit] = useState(6); // Pagination: load 6 at a time
  const [isMounted, setIsMounted] = useState(false);

  const { compareList } = useCompare();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleFilterChange = (filters: {
    maxTuition?: number;
    minRating?: number;
    selectedLocation?: string;
    selectedType?: "All" | "Public" | "Private";
  }) => {
    if (filters.maxTuition !== undefined) setMaxTuition(filters.maxTuition);
    if (filters.minRating !== undefined) setMinRating(filters.minRating);
    if (filters.selectedLocation !== undefined) setSelectedLocation(filters.selectedLocation);
    if (filters.selectedType !== undefined) setSelectedType(filters.selectedType);
    setLimit(6); // reset pagination on filter change
  };

  const handleReset = () => {
    setSearch("");
    setMaxTuition(70000);
    setMinRating(1);
    setSelectedLocation("All");
    setSelectedType("All");
    setLimit(6);
  };

  // Compute unique locations for filter options
  const locations = Array.from(new Set(colleges.map((c) => c.location)));

  // Filter Logic
  const filteredColleges = colleges.filter((college) => {
    const matchesSearch =
      college.name.toLowerCase().includes(search.toLowerCase()) ||
      college.location.toLowerCase().includes(search.toLowerCase()) ||
      college.courses.some((c) => c.toLowerCase().includes(search.toLowerCase()));

    const matchesTuition = college.tuition <= maxTuition;
    const matchesRating = college.rating >= minRating;
    const matchesLocation = selectedLocation === "All" ? true : college.location === selectedLocation;
    const matchesType = selectedType === "All" ? true : college.type === selectedType;

    return matchesSearch && matchesTuition && matchesRating && matchesLocation && matchesType;
  });

  const displayedColleges = filteredColleges.slice(0, limit);
  const hasMore = filteredColleges.length > limit;

  const handleLoadMore = () => {
    setLimit((prev) => prev + 6);
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      
      {/* Header section */}
      <section className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight">
          Explore Colleges
        </h1>
        <p className="text-zinc-400 mt-3 text-lg">
          Search and compare top universities with comprehensive outcomes.
        </p>
        <div className="mt-8">
          <SearchBar search={search} setSearch={setSearch} />
        </div>
      </section>

      {/* Grid Layout */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Filter sidebar column */}
        <FilterSidebar
          maxTuition={maxTuition}
          minRating={minRating}
          selectedLocation={selectedLocation}
          selectedType={selectedType}
          locations={locations}
          onFilterChange={handleFilterChange}
          onReset={handleReset}
        />

        {/* Catalog List */}
        <div className="flex-1 flex flex-col items-center">
          {displayedColleges.length === 0 ? (
            <div className="text-center text-zinc-500 py-20 w-full border border-dashed border-zinc-800 rounded-3xl">
              <p className="text-xl">No colleges match your filter criteria.</p>
              <button
                onClick={handleReset}
                className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-2.5 rounded-xl transition font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 w-full">
                {displayedColleges.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>

              {/* Pagination control */}
              {hasMore && (
                <button
                  onClick={handleLoadMore}
                  className="mt-12 border border-zinc-700 hover:bg-zinc-900 px-8 py-3.5 rounded-xl transition font-bold"
                >
                  Load More Colleges
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Floating Compare Tray */}
      {isMounted && compareList.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40 max-w-sm w-full animate-bounce-short">
          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-3xl shadow-2xl flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-650 text-white text-xs font-bold">
                {compareList.length}
              </span>
              <p className="text-sm font-semibold">Colleges Selected</p>
            </div>
            <Link
              href="/compare"
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl text-xs font-bold transition"
            >
              Compare
            </Link>
          </div>
        </div>
      )}

    </main>
  );
}
