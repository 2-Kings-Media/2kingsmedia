import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const services = [
  {
    title: "Photography",
    description:
      "Events, portraits, and brand photography that captures the real moments — not just the posed ones. Family celebrations, church and community events, headshots, and business shoots.",
    tags: ["Events & celebrations", "Portraits & headshots", "Brand shoots"],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
      </svg>
    ),
  },
  {
    title: "Video Production",
    description:
      "Full-coverage event video, business promos, interviews, and social-ready edits. From a single highlight reel to complete coverage of your program or forum.",
    tags: ["Event coverage", "Promos & interviews", "Social video & edits"],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
  },
  {
    title: "Drone & Aerial",
    description:
      "Aerial photo and video that shows the full picture — properties, venues, outdoor events, and community projects from above.",
    tags: ["Aerial video", "Aerial photos", "Properties & events"],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
      </svg>
    ),
  },
];

export default function FeaturedServices() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="What We Shoot"
            heading="Every Frame"
            goldText="Tells a Story"
            subtext="Pick what you need — every booking starts with a conversation, and you get a quote built around your date, location, and vision. No packages to guess at."
          />
        </FadeUp>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {services.map((service, i) => (
            <FadeUp key={service.title} delay={i * 100}>
              <div className="group rounded-2xl border border-white/5 bg-surface-light p-8 transition-all duration-300 hover:border-gold/20 hover:bg-surface-lighter">
                <div className="mb-5 inline-flex rounded-xl bg-gold/10 p-3 text-gold transition-colors group-hover:bg-gold/15">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                <p className="mb-5 leading-relaxed text-white/50">
                  {service.description}
                </p>
                <div className="mb-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/services"
                  className="text-sm font-medium text-gold transition-colors hover:text-gold-light"
                >
                  Learn more &rarr;
                </Link>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
