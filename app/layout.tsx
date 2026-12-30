import type { Metadata } from "next";
import { Archivo, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import RevealObserver from "./components/RevealObserver";

const display = Archivo({
  variable: "--font-display-face",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Likhith Yogesh | AI Software Engineer",
  description:
    "AI Software Engineer at Ipser Labs. I build AI products, cloud setups and data pipelines. MS in Information Systems, Northeastern University.",
  keywords: [
    "software engineer",
    "cloud engineer",
    "devops",
    "kubernetes",
    "terraform",
    "llm",
    "rag",
    "mlops",
  ],
  openGraph: {
    title: "Likhith Yogesh | AI Software Engineer",
    description:
      "I build AI products, cloud setups and data pipelines.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <div className="backdrop" aria-hidden>
          <div className="backdrop__blob backdrop__blob--a" />
          <div className="backdrop__blob backdrop__blob--b" />
          <div className="backdrop__blob backdrop__blob--c" />
        </div>
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn btn--primary"
        >
          Skip to content
        </a>
        <RevealObserver />
        {children}
      </body>
    </html>
  );
}
