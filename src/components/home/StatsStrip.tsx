import FadeUp from "@/components/ui/FadeUp";

const stats = [
  { value: "1K+", label: "Followers" },
  { value: "50+", label: "Projects delivered" },
  { value: "4+", label: "Counties served" },
  { value: "Triangle", label: "& surrounding NC" },
];

export default function StatsStrip() {
  return (
    <FadeUp>
      <div className="border-y border-white/5 py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="font-serif text-4xl font-bold text-gold sm:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-white/30 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeUp>
  );
}
