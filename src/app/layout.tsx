import type { Metadata } from "next";
import { Geist, Playfair_Display, Bebas_Neue } from "next/font/google";
import SiteShell from "@/components/layout/SiteShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "2 Kings Media | Veteran Owned. Community Driven.",
  description:
    "Full-service media company delivering web development, branding, video production, and strategic storytelling for organizations that strengthen communities.",
  keywords: [
    "media company",
    "web development",
    "branding",
    "video production",
    "veteran owned",
    "community",
    "nonprofit",
    "small business",
    "Henderson NC",
  ],
  openGraph: {
    title: "2 Kings Media | Veteran Owned. Community Driven.",
    description:
      "Full-service media company delivering web development, branding, video production, and strategic storytelling.",
    type: "website",
    url: "https://2kingsmedia.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${playfair.variable} ${bebasNeue.variable} antialiased`}
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
