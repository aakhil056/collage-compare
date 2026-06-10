"use client";

import { useState } from "react";
import Link from "next/link";
import { colleges } from "@/data/colleges";

interface Recommendation {
  college: typeof colleges[0];
  status: "Safe" | "Target" | "Reach" | "Unlikely";
  scoreMatchPercentage: number;
}

export default function PredictorPage() {
  // Academic inputs
  const [gpa, setGpa] = useState<number>(3.5);
  const [sat, setSat] = useState<number>(1300);
  const [act, setAct] = useState<number>(28);
  const [useACT, setUseACT] = useState(false);
  const [results, setResults] = useState<Recommendation[] | null>(null);

  const calculateChances = (e: React.FormEvent) => {
    e.preventDefault();

    const matches: Recommendation[] = colleges.map((college) => {
      const criteria = college.admissionCriteria;

      // GPA delta (max weight)
      const gpaDiff = gpa - criteria.minGPA;

      // Test score delta
      let testScoreDiff = 0;
      if (useACT) {
        testScoreDiff = (act - criteria.minACT) / 4; // normalized scaling
      } else {
        testScoreDiff = (sat - criteria.minSAT) / 160; // normalized scaling
      }

      // Aggregate suitability score
      const aggregateScore = gpaDiff * 1.5 + testScoreDiff * 1.0;

      let status: "Safe" | "Target" | "Reach" | "Unlikely";

      if (aggregateScore >= 0.2) {
        status = "Safe";
      } else if (aggregateScore >= -0.05) {
        status = "Target";
      } else if (aggregateScore >= -0.3) {
        status = "Reach";
      } else {
        status = "Unlikely";
      }

      // Convert suitability to a visual match index percentage
      const scoreMatchPercentage = Math.min(
        100,
        Math.max(
          10,
          Math.round(85 + aggregateScore * 30)
        )
      );

      return {
        college,
        status,
        scoreMatchPercentage,
      };
    });

    setResults(matches);
  };

  const clearChances = () => {
    setResults(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Safe":
        return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
      case "Target":
        return "text-blue-400 bg-blue-500/10 border-blue-500/20";
      case "Reach":
        return "text-amber-400 bg-amber-500/10 border-amber-500/20";
      default:
        return "text-red-400 bg-red-500/10 border-red-500/20";
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-16">
      
      {/* Header */}
      <section className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-extrabold tracking-tight">
          College Admission Predictor
        </h1>
        <p className="text-zinc-400 mt-3 text-lg">
          Evaluate your standardized test scores and GPA to calculate match categories across top US universities.
        </p>
      </section>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        
        {/* Left Column: Form Inputs */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 h-fit sticky top-28">
          <h3 className="text-xl font-bold text-white mb-6">Enter Your Academic Profile</h3>
          
          <form onSubmit={calculateChances} className="space-y-6">
            
            {/* GPA */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  Unweighted GPA
                </label>
                <span className="text-sm font-bold text-white">{gpa.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="2.0"
                max="4.0"
                step="0.05"
                value={gpa}
                onChange={(e) => setGpa(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                <span>2.0</span>
                <span>3.0</span>
                <span>4.0</span>
              </div>
            </div>

            {/* Test Toggle */}
            <div className="flex items-center justify-between border-y border-zinc-800 py-3">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                Standardized Test
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUseACT(false)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    !useACT ? "bg-blue-600 text-white" : "bg-zinc-950 text-zinc-400"
                  }`}
                >
                  SAT
                </button>
                <button
                  type="button"
                  onClick={() => setUseACT(true)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition ${
                    useACT ? "bg-blue-600 text-white" : "bg-zinc-950 text-zinc-400"
                  }`}
                >
                  ACT
                </button>
              </div>
            </div>

            {/* SAT Score */}
            {!useACT ? (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    SAT Score
                  </label>
                  <span className="text-sm font-bold text-white">{sat}</span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="1600"
                  step="10"
                  value={sat}
                  onChange={(e) => setSat(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                  <span>400</span>
                  <span>1000</span>
                  <span>1600</span>
                </div>
              </div>
            ) : (
              /* ACT Score */
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    ACT Score
                  </label>
                  <span className="text-sm font-bold text-white">{act}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="36"
                  step="1"
                  value={act}
                  onChange={(e) => setAct(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-950 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 mt-1">
                  <span>1</span>
                  <span>18</span>
                  <span>36</span>
                </div>
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition shadow-lg shadow-blue-600/20"
              >
                Predict Matches
              </button>
              {results && (
                <button
                  type="button"
                  onClick={clearChances}
                  className="border border-zinc-700 hover:bg-zinc-800 text-zinc-300 font-bold px-4 rounded-xl transition"
                >
                  Clear
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: Recommendations */}
        <div className="md:col-span-2 space-y-8">
          {!results ? (
            <div className="flex flex-col items-center justify-center border border-dashed border-zinc-800 rounded-3xl p-12 text-center h-[400px]">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-white">Chances calculator is ready</h3>
              <p className="text-zinc-500 mt-2 text-sm max-w-sm">
                Enter your GPA and standardized scores in the sidebar to generate university matching recommendations.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Your Admission Predictor Results</h2>

              {(["Safe", "Target", "Reach", "Unlikely"] as const).map((category) => {
                const categoryMatches = results.filter((r) => r.status === category);

                return (
                  <div key={category} className="space-y-4">
                    <h3 className="text-lg font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                      <span>
                        {category === "Safe" && "🟢"}
                        {category === "Target" && "🔵"}
                        {category === "Reach" && "🟡"}
                        {category === "Unlikely" && "🔴"}
                      </span>
                      {category} Matches ({categoryMatches.length})
                    </h3>

                    {categoryMatches.length === 0 ? (
                      <p className="text-zinc-650 text-xs italic pl-8">No colleges match this categorization.</p>
                    ) : (
                      <div className="grid md:grid-cols-2 gap-4">
                        {categoryMatches.map((rec) => (
                          <div
                            key={rec.college.id}
                            className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl flex flex-col justify-between hover:border-blue-500 transition duration-300 shadow-md"
                          >
                            <div>
                              <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-white text-base line-clamp-1">
                                  {rec.college.name}
                                </h4>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(rec.status)}`}>
                                  {rec.scoreMatchPercentage}% Match
                                </span>
                              </div>
                              <p className="text-xs text-zinc-400 mb-4">📍 {rec.college.location}</p>
                              
                              <div className="text-[10px] text-zinc-500 space-y-1 bg-zinc-950/40 p-3 rounded-xl border border-zinc-850/50 mb-4">
                                <div className="flex justify-between">
                                  <span>Required min GPA:</span>
                                  <span className="font-bold text-zinc-350">{rec.college.admissionCriteria.minGPA}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Required min SAT/ACT:</span>
                                  <span className="font-bold text-zinc-350">
                                    {rec.college.admissionCriteria.minSAT} / {rec.college.admissionCriteria.minACT}
                                  </span>
                                </div>
                              </div>
                            </div>

                            <Link
                              href={`/college/${rec.college.id}`}
                              className="block w-full text-center py-2 text-xs font-semibold rounded-xl bg-zinc-950 border border-zinc-800 text-blue-400 hover:bg-zinc-850 transition"
                            >
                              Explore Admissions
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </main>
  );
}
