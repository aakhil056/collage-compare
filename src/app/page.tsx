import Link from "next/link";
import FeaturedColleges from "@/components/FeaturedColleges";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-32 text-center">

        <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">
          Find Your Perfect Campus
        </h1>

        <h2 className="mt-4 text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          Navigate Your Future
        </h2>

        <p className="mt-8 max-w-3xl text-xl text-gray-400">
          Campus Compass helps students explore, compare and discover the
          best colleges with rankings, fees, placements and detailed insights.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            href="/colleges"
            className="rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700 transition"
          >
            Explore Colleges
          </Link>

          <Link
            href="/compare"
            className="rounded-xl border border-gray-700 px-8 py-4 font-semibold hover:bg-gray-900 transition"
          >
            Compare Colleges
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-zinc-900 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl">🎓</h2>
            <h3 className="text-4xl font-bold mt-4">500+</h3>
            <p className="text-gray-400 mt-2">Top Colleges</p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl">👨‍🎓</h2>
            <h3 className="text-4xl font-bold mt-4">100K+</h3>
            <p className="text-gray-400 mt-2">Students Guided</p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl">⭐</h2>
            <h3 className="text-4xl font-bold mt-4">4.8</h3>
            <p className="text-gray-400 mt-2">Average Rating</p>
          </div>

          <div className="bg-zinc-900 rounded-3xl p-8 text-center hover:scale-105 transition">
            <h2 className="text-5xl">🏆</h2>
            <h3 className="text-4xl font-bold mt-4">95%</h3>
            <p className="text-gray-400 mt-2">Success Rate</p>
          </div>

        </div>
      </section>

      {/* Featured Colleges */}
      <FeaturedColleges />

    </main>
  );
}
