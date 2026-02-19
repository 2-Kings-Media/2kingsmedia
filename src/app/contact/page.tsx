import type { Metadata } from "next";
import SectionHeader from "@/components/ui/SectionHeader";
import FadeUp from "@/components/ui/FadeUp";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact | 2 Kings Media",
  description:
    "Get in touch with 2 Kings Media. Book a free consultation and let's discuss how we can help your organization grow.",
};

export default function ContactPage() {
  return (
    <>
      <div className="pt-24" />
      <section className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute bottom-0 right-1/4 h-[500px] w-[600px] translate-y-1/3 rounded-full bg-gold/3 blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <FadeUp>
            <SectionHeader
              eyebrow="Get in Touch"
              heading="Ready to"
              goldText="Amplify Your Impact?"
              subtext="Book a free consultation and let's discuss how we can help your organization grow."
            />
          </FadeUp>

          <div className="mt-16 grid gap-12 lg:grid-cols-5">
            <FadeUp className="lg:col-span-3">
              <ContactForm />
            </FadeUp>
            <FadeUp delay={200} className="lg:col-span-2">
              <ContactInfo />
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
