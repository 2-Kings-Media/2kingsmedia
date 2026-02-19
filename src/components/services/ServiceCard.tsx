import Badge from "@/components/ui/Badge";

interface ServiceCardProps {
  title: string;
  description: string;
  features: string[];
  icon: React.ReactNode;
  flagship?: boolean;
}

export default function ServiceCard({
  title,
  description,
  features,
  icon,
  flagship = false,
}: ServiceCardProps) {
  return (
    <div
      className={`group rounded-2xl border p-8 transition-all duration-300 ${
        flagship
          ? "border-gold/20 bg-surface-lighter glow-gold"
          : "border-white/5 bg-surface-light hover:border-gold/20 hover:bg-surface-lighter"
      }`}
    >
      <div className="mb-5 flex items-center gap-3">
        <div className="inline-flex rounded-xl bg-gold/10 p-3 text-gold">
          {icon}
        </div>
        {flagship && <Badge>Flagship</Badge>}
      </div>
      <h3 className="mb-3 text-xl font-semibold">{title}</h3>
      <p className="mb-6 leading-relaxed text-white/50">{description}</p>
      <ul className="space-y-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-white/40">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-gold/60"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
