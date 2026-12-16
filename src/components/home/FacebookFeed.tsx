"use client";

import SectionHeader from "@/components/ui/SectionHeader";

const FB_PAGE_URL = "https://www.facebook.com/profile.php?id=61558052639828";
const ENCODED_URL = encodeURIComponent(FB_PAGE_URL);

export default function FacebookFeed() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Follow Along"
          heading="Stay Connected"
          subtext="See what we've been up to — behind the scenes, community highlights, and the latest from 2 Kings Media."
        />

        <div className="mt-12 flex flex-col items-center gap-6">
          <div className="w-full max-w-[500px] overflow-hidden rounded-xl border border-white/10">
            <iframe
              src={`https://www.facebook.com/plugins/page.php?href=${ENCODED_URL}&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`}
              width="500"
              height="600"
              style={{ border: "none", overflow: "hidden", width: "100%" }}
              scrolling="no"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              title="2 Kings Media Facebook Feed"
            />
          </div>

          <a
            href={FB_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-white/60 transition-all hover:border-gold/30 hover:text-gold"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Follow us on Facebook
          </a>
        </div>
      </div>
    </section>
  );
}
