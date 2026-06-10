"use client";

import { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { colleges } from "@/data/colleges";
import { useAuth } from "@/context/AuthContext";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default function CollegeDetails({ params }: Props) {
  const { id } = use(params);
  const college = colleges.find((item) => item.id === Number(id));

  if (!college) {
    notFound();
  }

  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<"overview" | "courses" | "reviews" | "qa">("overview");

  // Local state for interactive submissions
  const [reviews, setReviews] = useState(college.reviews);
  const [questions, setQuestions] = useState(college.discussions);

  // Review Form States
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewAuthor, setReviewAuthor] = useState("");

  // Q&A Form States
  const [newQuestionText, setNewQuestionText] = useState("");
  const [answerInputs, setAnswerInputs] = useState<{ [key: string]: string }>({});

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const author = user ? user.name : reviewAuthor || "Anonymous";
    if (!newReviewText.trim()) return;

    const newReview = {
      id: `r-${Date.now()}`,
      author,
      rating: newReviewRating,
      text: newReviewText,
      date: new Date().toISOString().split("T")[0],
    };

    setReviews([newReview, ...reviews]);
    setNewReviewText("");
    setReviewAuthor("");
    alert("Review submitted successfully!");
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    if (!user) {
      alert("Please sign in to ask a question.");
      return;
    }

    const newQuestion = {
      id: `q-${Date.now()}`,
      question: newQuestionText,
      answers: [],
    };

    setQuestions([...questions, newQuestion]);
    setNewQuestionText("");
    alert("Question posted successfully!");
  };

  const handleAnswerSubmit = (questionId: string) => {
    const answerText = answerInputs[questionId];
    if (!answerText || !answerText.trim()) return;
    if (!user) {
      alert("Please sign in to answer questions.");
      return;
    }

    const updated = questions.map((q) => {
      if (q.id === questionId) {
        return {
          ...q,
          answers: [
            ...q.answers,
            {
              author: user.name,
              text: answerText,
              date: new Date().toISOString().split("T")[0],
            },
          ],
        };
      }
      return q;
    });

    setQuestions(updated);
    setAnswerInputs({ ...answerInputs, [questionId]: "" });
    alert("Answer posted successfully!");
  };

  return (
    <main className="min-h-screen bg-black text-white pb-20">
      
      {/* Hero Image Section */}
      <div className="relative">
        <img
          src={college.image}
          alt={college.name}
          className="w-full h-[450px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end">
          <div className="p-10 max-w-7xl mx-auto w-full">
            <Link
              href="/colleges"
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white mb-6 text-sm font-semibold transition"
            >
              ← Back to Colleges
            </Link>
            <h1 className="text-5xl font-extrabold tracking-tight">
              {college.name}
            </h1>
            <p className="text-xl text-zinc-300 mt-3 flex items-center gap-2">
              📍 {college.location}
            </p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-zinc-800 bg-zinc-950 sticky top-[72px] z-30">
        <div className="max-w-7xl mx-auto px-6 flex gap-8">
          {(["overview", "courses", "reviews", "qa"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 text-base font-bold transition capitalize relative ${
                activeTab === tab
                  ? "text-blue-500"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {tab === "qa" ? "Q&A Discussion" : tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Contents */}
      <section className="max-w-7xl mx-auto py-12 px-6">
        
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-10">
            {/* Quick Metrics grid */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
                <h3 className="text-zinc-500 text-sm uppercase font-semibold">Rating</h3>
                <p className="text-3xl font-extrabold mt-3 text-white">⭐ {college.rating}</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
                <h3 className="text-zinc-500 text-sm uppercase font-semibold">Fees</h3>
                <p className="text-3xl font-extrabold mt-3 text-white">{college.fees}</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
                <h3 className="text-zinc-500 text-sm uppercase font-semibold">Acceptance</h3>
                <p className="text-3xl font-extrabold mt-3 text-white">{college.acceptanceRate}</p>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
                <h3 className="text-zinc-500 text-sm uppercase font-semibold">Placement Rate</h3>
                <p className="text-3xl font-extrabold mt-3 text-green-400">{college.placement}</p>
              </div>
            </div>

            {/* About Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
              <h2 className="text-3xl font-bold mb-4">About</h2>
              <p className="text-zinc-300 leading-8 text-lg">
                {college.description}
                <br />
                <span className="block mt-4 text-sm text-zinc-500">
                  Offering cutting edge research opportunities, award winning faculties, and global connections.
                </span>
              </p>
            </div>
          </div>
        )}

        {/* COURSES TAB */}
        {activeTab === "courses" && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-6">Popular Courses Offered</h2>
            <p className="text-zinc-400 mb-8">
              Explore the key program concentrations that this institution is globally renowned for:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {college.courses.map((course, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 border border-zinc-800 p-6 rounded-2xl flex items-center justify-between hover:border-blue-500 transition duration-200"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white">{course}</h3>
                    <p className="text-xs text-zinc-500 mt-1">4-Year Undergraduate Major</p>
                  </div>
                  <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-semibold">
                    STEM Focus
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab === "reviews" && (
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Reviews list column */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-3xl font-bold mb-6">Student Feedback ({reviews.length})</h2>
              {reviews.length === 0 ? (
                <p className="text-zinc-500">No reviews posted yet. Be the first to share your thoughts!</p>
              ) : (
                <div className="space-y-6">
                  {reviews.map((rev) => (
                    <div key={rev.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                      <div className="flex justify-between items-center mb-3">
                        <div>
                          <p className="font-bold text-white text-base">{rev.author}</p>
                          <p className="text-xs text-zinc-500">{rev.date}</p>
                        </div>
                        <span className="bg-yellow-500/10 text-yellow-500 px-2.5 py-1 rounded-lg text-xs font-bold border border-yellow-500/20">
                          ⭐ {rev.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="text-zinc-300 leading-relaxed text-sm">{rev.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit review column */}
            <div>
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl sticky top-28">
                <h3 className="text-xl font-bold text-white mb-6">Write a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  {!user && (
                    <div>
                      <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        placeholder="e.g. John Doe"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white outline-none focus:border-blue-500 text-sm transition"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                      Rating Star
                    </label>
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white outline-none focus:border-blue-500 text-sm transition"
                    >
                      <option value={5}>5 Stars (Excellent)</option>
                      <option value={4}>4 Stars (Good)</option>
                      <option value={3}>3 Stars (Average)</option>
                      <option value={2}>2 Stars (Poor)</option>
                      <option value={1}>1 Star (Terrible)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">
                      Your Comments
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      placeholder="Share your academic experiences at this university..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white outline-none focus:border-blue-500 text-sm transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-600/20"
                  >
                    Submit Feedback
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Q&A / DISCUSSIONS TAB */}
        {activeTab === "qa" && (
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Questions list column */}
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-3xl font-bold">Q&A Discussion Forum</h2>
              {questions.length === 0 ? (
                <p className="text-zinc-500">No questions posted yet. Ask anything about student life, cutoffs, or programs!</p>
              ) : (
                <div className="space-y-6">
                  {questions.map((q) => (
                    <div key={q.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
                      <div className="flex items-start gap-2.5 mb-4">
                        <span className="text-lg">❓</span>
                        <h4 className="text-lg font-bold text-white leading-tight">{q.question}</h4>
                      </div>

                      {/* Answers thread */}
                      {q.answers.length > 0 && (
                        <div className="border-t border-zinc-800/80 pt-4 mt-4 space-y-4">
                          {q.answers.map((ans, idx) => (
                            <div key={idx} className="bg-zinc-950/60 p-4 rounded-2xl text-sm border border-zinc-850">
                              <div className="flex justify-between items-center mb-1.5">
                                <span className="font-bold text-zinc-300">💡 {ans.author}</span>
                                <span className="text-[10px] text-zinc-550">{ans.date}</span>
                              </div>
                              <p className="text-zinc-400">{ans.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Answer Input form (only if logged in) */}
                      <div className="mt-4 flex gap-2 border-t border-zinc-800/60 pt-4">
                        <input
                          type="text"
                          value={answerInputs[q.id] || ""}
                          onChange={(e) =>
                            setAnswerInputs({ ...answerInputs, [q.id]: e.target.value })
                          }
                          placeholder={
                            user ? "Write a helpful answer..." : "Sign in to answer this question"
                          }
                          disabled={!user}
                          className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-blue-500 transition disabled:opacity-50"
                        />
                        <button
                          onClick={() => handleAnswerSubmit(q.id)}
                          disabled={!user || !(answerInputs[q.id]?.trim())}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition disabled:opacity-50"
                        >
                          Post
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ask a new Question column */}
            <div>
              <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl sticky top-28">
                <h3 className="text-xl font-bold text-white mb-4">Ask a Question</h3>
                <p className="text-xs text-zinc-500 mb-6">
                  Get answers from alumni, current students, and counselors.
                </p>
                <form onSubmit={handleQuestionSubmit} className="space-y-4">
                  <textarea
                    required
                    rows={4}
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    placeholder={
                      user
                        ? "What would you like to know about this college?"
                        : "Please sign in to post questions."
                    }
                    disabled={!user}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-white outline-none focus:border-blue-500 text-sm transition resize-none disabled:opacity-50"
                  />

                  <button
                    type="submit"
                    disabled={!user || !newQuestionText.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition shadow-lg shadow-blue-600/20 disabled:opacity-50"
                  >
                    Post Question
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </section>

    </main>
  );
}
