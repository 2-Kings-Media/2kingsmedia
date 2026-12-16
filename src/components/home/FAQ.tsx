"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";

const faqs = [
  {
    q: "How much does it cost?",
    a: "Every project is quoted individually — there are no set packages to decode. Once you submit a request with your date, location, and what you need, Roy reviews it personally and sends back a quote. You're never locked into a price before you understand what you're getting.",
  },
  {
    q: "What areas do you cover?",
    a: "We're based in Henderson, NC and serve the Triangle and surrounding communities — Vance, Granville, Warren, Franklin, Wake, Durham, Orange, and Person counties. Have something outside the region? Reach out and we'll figure it out.",
  },
  {
    q: "What kinds of events do you film?",
    a: "Family celebrations, weddings, church events, community programs, business promos, Job Corps and YouthBuild forums, nonprofit events, festivals, and more. If it matters to your community, it matters to us.",
  },
  {
    q: "How do I book a shoot?",
    a: "Send Roy a DM on Instagram (@unk_el_roy252), shoot an email to info@2kingsmedia.com, or use the contact form on this site. Tell him what you need, when, and where — he replies personally to confirm availability and quote the project.",
  },
  {
    q: "Who will I be working with?",
    a: "Roy Brown Jr. reviews every request and handles all client communication personally. He shows up to every shoot himself or alongside a trusted member of the 2 Kings creative network. You're not handed off to a stranger.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp>
          <SectionHeader
            eyebrow="Good to Know"
            heading="Your Questions,"
            goldText="Answered"
            subtext="Straight answers before you book."
          />
        </FadeUp>

        <div className="mt-16 mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, i) => (
            <FadeUp key={i} delay={i * 60}>
              <div className="rounded-2xl border border-white/5 bg-surface-light overflow-hidden transition-all duration-300 hover:border-gold/15">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 px-8 py-6 text-left"
                >
                  <span className="font-semibold text-white/90">{faq.q}</span>
                  <span className={`flex-shrink-0 text-gold transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  </span>
                </button>
                {open === i && (
                  <div className="px-8 pb-6 text-white/50 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
