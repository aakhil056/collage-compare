export default function StatsSection() {
  const stats = [
    {
      title: "500+",
      subtitle: "Top Colleges",
      icon: "🎓",
    },
    {
      title: "100K+",
      subtitle: "Students Guided",
      icon: "👨‍🎓",
    },
    {
      title: "4.8★",
      subtitle: "Average Rating",
      icon: "⭐",
    },
    {
      title: "95%",
      subtitle: "Success Rate",
      icon: "🏆",
    },
  ];

  return (
    <section className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl bg-zinc-900 border border-zinc-800 p-8 text-center hover:scale-105 hover:border-blue-500 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{item.icon}</div>

              <h2 className="text-4xl font-bold text-white">
                {item.title}
              </h2>

              <p className="text-zinc-400 mt-2">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
