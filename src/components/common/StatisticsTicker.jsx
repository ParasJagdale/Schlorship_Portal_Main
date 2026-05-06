export default function StatisticsTicker() {
  const stats = [
    { label: "Students Registered", value: "2.4 Lakh", icon: "👥" },
    { label: "Active Schemes", value: "42", icon: "📚" },
    { label: "Approved Institutes", value: "3,120", icon: "🏫" },
    { label: "Disbursed Amount", value: "₹128 Cr", icon: "💵" },
  ];

  return (
    <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white py-6 md:py-8 shadow-lg">
      <div className="mx-auto max-w-7xl px-3 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 md:gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm p-4 md:p-6 border border-white/25 hover:bg-white/25 transition"
            >
              <span className="text-2xl md:text-4xl mb-2 md:mb-3">
                {stat.icon}
              </span>
              <p className="text-xs md:text-sm text-blue-100 font-semibold text-center line-clamp-2">
                {stat.label}
              </p>
              <p className="text-lg md:text-2xl font-black text-white mt-1 md:mt-2">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
