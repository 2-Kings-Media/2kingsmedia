import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "2 Kings Media | Veteran Owned. Community Driven.",
  description:
    "Black- and veteran-owned media firm strengthening communities through strategic storytelling, marketing, and business consulting.",
  keywords: [
    "media",
    "marketing",
    "storytelling",
    "veteran owned",
    "community",
    "consulting",
    "nonprofit",
    "small business",
  ],
  openGraph: {
    title: "2 Kings Media | Veteran Owned. Community Driven.",
    description:
      "Strategic storytelling and media services for nonprofits, small businesses, and public organizations.",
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
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
