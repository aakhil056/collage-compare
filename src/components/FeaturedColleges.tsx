"use client";

import CollegeCard from "./CollegeCard";
import { colleges } from "@/data/colleges";

interface FeaturedCollegesProps {
  search?: string;
  limit?: number;
}

export default function FeaturedColleges({
  search = "",
  limit,
}: FeaturedCollegesProps) {
  // Filter colleges based on search query
  const filteredColleges = colleges.filter(
    (college) =>
      college.name.toLowerCase().includes(search.toLowerCase()) ||
      college.location.toLowerCase().includes(search.toLowerCase())
  );

  // Apply optional limit (e.g. for landing page vs directory catalog)
  const displayedColleges = limit ? filteredColleges.slice(0, limit) : filteredColleges;

  return (
    <section className="bg-zinc-950 py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {filteredColleges.length === 0 ? (
          <div className="text-center text-zinc-400 text-xl py-20">
            No colleges found.
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {displayedColleges.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
