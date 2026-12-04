import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Newsreader,
  Schibsted_Grotesk,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["italic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kunal Gupta — AI & Full-Stack Developer | kunalgupta25.me",
  description:
    "I build websites, AI applications, and automations for businesses and teams — turning ideas into working software that saves real hours every week.",
  keywords: [
    "Kunal Gupta",
    "AI Developer",
    "Full-Stack Developer",
    "Web Development",
    "AI Automation",
    "Next.js",
    "Portfolio",
  ],
  authors: [{ name: "Kunal Gupta" }],
  openGraph: {
    title: "Kunal Gupta — AI & Full-Stack Developer",
    description:
      "I turn ideas into working software — websites, AI products, and automations that save real hours every week.",
    siteName: "kunalgupta25.me",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${bricolage.variable} ${schibsted.variable} ${newsreader.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
