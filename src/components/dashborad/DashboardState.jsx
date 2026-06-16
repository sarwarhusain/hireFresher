"use client";

export default function DashboardStat({ stateData = [] }) {
  return (
    <section className="overflow-hidden">
      <div className="mt-20 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stateData.map((stat) => (
          <div
            key={stat.id}
            className="
              group relative overflow-hidden rounded-3xl p-8
              backdrop-blur-xl transition-all duration-300
              bg-default-900 text-default-50 border border-default-700
              dark:bg-default-100 dark:text-default-900 dark:border-default-300
              hover:-translate-y-1 hover:shadow-2xl hover:border-violet-500
            "
          >
            {/* Card Glow */}
            <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-white/10 blur-3xl transition-all duration-300 group-hover:bg-violet-500/20 dark:bg-black/10 dark:group-hover:bg-violet-400/20" />

            {/* Icon */}
            <div className="relative z-10">
              {stat.icon}
            </div>

            {/* Number */}
            <h3 className="relative z-10 mt-10 text-5xl font-bold tracking-tight">
              {stat.value}
            </h3>

            {/* Label */}
            <p className="relative z-10 mt-4 text-sm text-default-300 dark:text-default-600">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}