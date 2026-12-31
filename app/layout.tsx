import type { Metadata, Viewport } from "next";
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

const { profile, skills, education, experience } = getPortfolio();

// Structured data so search engines and link previews know who this page is about
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.roles.join(", "),
  worksFor: { "@type": "Organization", name: experience[0]?.company },
  address: { "@type": "PostalAddress", addressLocality: profile.location },
  email: `mailto:${profile.social.email}`,
  sameAs: [profile.social.github, profile.social.linkedin].filter(Boolean),
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  knowsAbout: skills.categories.flatMap((c) => c.items).slice(0, 40),
};

// Matches the page background so mobile browser bars blend in, like iOS apps
export const viewport: Viewport = { themeColor: "#0b0d12", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL("https://likhith-portfolio-website.vercel.app"),
  title: `${profile.name} | ${profile.roles.join(" and ")}`,
  description: `${profile.name}, ${profile.roles.join(" and ")}. ${profile.tagline} Python, LLMs, RAG, AI agents, React, Next.js, AWS, Kubernetes.`,
  keywords: [...profile.roles, ...skills.categories.flatMap((c) => c.items).slice(0, 24)],
  authors: [{ name: profile.name }],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
