interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  goldText?: string;
  subtext?: string;
  align?: "center" | "left";
}

export default function SectionHeader({
  eyebrow,
  heading,
  goldText,
  subtext,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
        {eyebrow}
      </span>
      <h2 className="mb-4 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
        {heading}{" "}
        {goldText && <span className="text-gradient-gold">{goldText}</span>}
      </h2>
      {subtext && (
        <p
          className={`text-lg leading-relaxed text-white/50 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"}`}
        >
          {subtext}
        </p>
      )}
    </div>
  );
}
