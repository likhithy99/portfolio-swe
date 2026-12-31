import type { Metadata } from "next";
import { JetBrains_Mono, Kanit } from "next/font/google";
import "./globals.css";
import RevealObserver from "./components/RevealObserver";
import { getPortfolio } from "./data/portfolio";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const { profile } = getPortfolio();

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.roles.join(" and ")}`,
  description: `${profile.roles.join(" and ")}. ${profile.tagline}`,
  openGraph: {
    title: `${profile.name} | ${profile.roles.join(" and ")}`,
    description: profile.tagline,
    type: "website",
    images: [profile.avatar],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${kanit.variable} ${mono.variable}`}>
      <body className="min-h-screen">
        <div className="ambient" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn--accent">
          Skip to content
        </a>
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
