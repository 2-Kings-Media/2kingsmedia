import ServiceCard from "./ServiceCard";
import FadeUp from "@/components/ui/FadeUp";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built with cutting-edge frameworks. Accessible, performant, and designed to convert.",
    features: [
      "Custom website design & development",
      "Responsive & mobile-first",
      "SEO fundamentals built in",
      "Content management systems",
      "Ongoing maintenance & support",
    ],
    flagship: true,
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "Branding & Design",
    description:
      "Complete visual identity systems that establish trust and recognition across every touchpoint — print and digital.",
    features: [
      "Logo design & brand marks",
      "Brand guidelines & style systems",
      "Print collateral design",
      "Digital asset creation",
      "Brand strategy consulting",
    ],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: "Video Production",
    description:
      "Professional video content — documentary, promotional, and event coverage. We produce media that moves people to action.",
    features: [
      "Documentary & story-driven content",
      "Promotional & marketing videos",
      "Event coverage & highlight reels",
      "Interview & testimonial videos",
      "Post-production & editing",
    ],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
      </svg>
    ),
  },
  {
    title: "Social Media Management",
    description:
      "Strategic social media presence with content calendars, community engagement, and growth strategies tailored to your audience.",
    features: [
      "Content calendar planning",
      "Community engagement & management",
      "Platform-specific strategy",
      "Analytics & performance reporting",
      "Paid social advertising",
    ],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
      </svg>
    ),
  },
  {
    title: "Content Creation",
    description:
      "Written content that tells your story — blogs, newsletters, press releases, and long-form articles that connect with your audience.",
    features: [
      "Blog posts & articles",
      "Newsletters & email campaigns",
      "Press releases & media kits",
      "Copywriting & messaging",
      "Content strategy & editorial planning",
    ],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: "Photography",
    description:
      "Professional photography for events, portraits, and editorial projects. Capturing the moments that tell your story.",
    features: [
      "Event photography",
      "Portraits & headshots",
      "Editorial & lifestyle shoots",
      "Product photography",
      "Photo editing & retouching",
    ],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 0 1 5.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 0 0-1.134-.175 2.31 2.31 0 0 1-1.64-1.055l-.822-1.316a2.192 2.192 0 0 0-1.736-1.039 48.774 48.774 0 0 0-5.232 0 2.192 2.192 0 0 0-1.736 1.039l-.821 1.316Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0ZM18.75 10.5h.008v.008h-.008V10.5Z" />
      </svg>
    ),
  },
  {
    title: "Drone Footage",
    description:
      "FAA-licensed aerial photography and videography. Stunning 4K footage that gives your projects a new perspective.",
    features: [
      "Aerial photography & videography",
      "FAA Part 107 licensed pilots",
      "4K ultra-high-definition capture",
      "Real estate & property tours",
      "Event & construction documentation",
    ],
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
      </svg>
    ),
  },
];

const tiers = [
  {
    name: "Starter",
    description:
      "For organizations just getting started. Essential deliverables to establish your presence and get moving.",
    ideal: "New businesses, early-stage nonprofits",
  },
  {
    name: "Growth",
    description:
      "For organizations ready to scale. Expanded scope, deeper strategy, and ongoing support to build momentum.",
    ideal: "Growing organizations, active campaigns",
  },
  {
    name: "Authority",
    description:
      "For organizations ready to lead. Comprehensive, multi-channel engagement with premium deliverables and dedicated support.",
    ideal: "Established organizations, regional reach",
  },
];

export default function ServicesGrid() {
  return (
    <>
      {/* Services grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <FadeUp key={service.title} delay={i * 75} className={i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}>
            <ServiceCard {...service} />
          </FadeUp>
        ))}
      </div>

      {/* Package tiers */}
      <div className="mt-24">
        <FadeUp>
          <div className="mb-12 text-center">
            <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-widest text-gold">
              Engagement Tiers
            </span>
            <h3 className="mb-4 font-serif text-3xl font-bold sm:text-4xl">
              Choose Your <span className="text-gradient-gold">Level</span>
            </h3>
            <p className="mx-auto max-w-2xl text-lg text-white/50">
              Every service is available across three tiers. We tailor the scope
              and depth to match where your organization is today.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-6 sm:grid-cols-3">
          {tiers.map((tier, i) => (
            <FadeUp key={tier.name} delay={i * 100}>
              <div className="flex flex-col rounded-2xl border border-white/5 bg-surface-light p-8 transition-all duration-300 hover:border-gold/20">
                <h4 className="mb-2 font-serif text-2xl font-bold text-gold">
                  {tier.name}
                </h4>
                <p className="mb-4 flex-1 leading-relaxed text-white/50">
                  {tier.description}
                </p>
                <div className="mb-6 text-sm text-white/30">
                  <span className="font-medium text-white/50">Ideal for:</span>{" "}
                  {tier.ideal}
                </div>
                <a
                  href="/contact"
                  className="rounded-full border border-gold/20 bg-gold/5 py-3 text-center text-sm font-semibold text-gold transition-all hover:bg-gold/10"
                >
                  Contact for Details
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </>
  );
}
