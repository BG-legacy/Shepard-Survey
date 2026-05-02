import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shepherd — No one should walk through the dark alone",
  description:
    "Shepherd is a care intelligence tool for churches, small groups, and Bible study leaders. Help shape what we build first.",
  openGraph: {
    title: "Shepherd — No one should walk through the dark alone",
    description:
      "A care intelligence tool for churches, small groups, and Bible study leaders. Help shape what we build first.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-bg-primary text-ink-primary">{children}</body>
    </html>
  );
}
