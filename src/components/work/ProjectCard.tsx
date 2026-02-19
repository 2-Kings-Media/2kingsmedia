import Badge from "@/components/ui/Badge";

interface ProjectCardProps {
  title: string;
  tag: string;
  summary: string;
  description: string;
  services: string[];
  highlights: string[];
}

export default function ProjectCard({
  title,
  tag,
  summary,
  description,
  services,
  highlights,
}: ProjectCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/5 bg-surface-light transition-all duration-300 hover:border-gold/20">
      {/* Placeholder image area */}
      <div className="flex h-64 items-center justify-center bg-surface-lighter sm:h-80">
        <span className="font-serif text-3xl font-bold text-gold/20">
          {title}
        </span>
      </div>

      <div className="p-8 sm:p-10">
        <Badge className="mb-4">{tag}</Badge>
        <h3 className="mb-2 font-serif text-2xl font-bold sm:text-3xl">
          {title}
        </h3>
        <p className="mb-4 text-lg font-medium text-white/60">{summary}</p>
        <p className="mb-8 leading-relaxed text-white/40">{description}</p>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold/60">
              Services Provided
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2 text-sm text-white/50"
                >
                  <span className="h-1 w-1 rounded-full bg-gold/60" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-widest text-gold/60">
              Highlights
            </h4>
            <ul className="space-y-2">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 text-sm text-white/50"
                >
                  <svg
                    className="h-4 w-4 shrink-0 text-gold/60"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
