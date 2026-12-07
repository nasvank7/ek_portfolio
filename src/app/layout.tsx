import type { Metadata, Viewport } from "next";
import { Geist, IBM_Plex_Mono, Syne } from "next/font/google";
import "./globals.css";
import { ExperienceProvider } from "@/components/providers/Experience";
import { Header } from "@/components/chrome/Header";
import { Cursor } from "@/components/chrome/Cursor";
import { ShowreelModal } from "@/components/media/ShowreelModal";
import { person, siteUrl, socials } from "@/content/site";

const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-syne", display: "swap" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });

const description = `${person.name} is a video editor and motion graphics artist in ${person.location}. ${person.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${person.name} — ${person.role}`,
    template: `%s — ${person.name}`,
  },
  description,
  keywords: [
    "Sreeraj EK",
    "video editor",
    "motion graphics artist",
    "Kerala video editor",
    "talking-head video editing",
    "Instagram Reels editor",
    "YouTube video editor",
    "Premiere Pro",
    "After Effects",
    "DaVinci Resolve",
  ],
  authors: [{ name: person.name, url: siteUrl }],
  creator: person.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: person.name,
    title: `${person.name} — ${person.role}`,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — ${person.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  jobTitle: person.role,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
  sameAs: socials.map((s) => s.href),
  knowsAbout: ["Video editing", "Motion graphics", "Colour grading", "Visual storytelling"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${syne.variable} ${geist.variable} ${plexMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <ExperienceProvider>
          <Header />
          {children}
          <ShowreelModal />
          <Cursor />
        </ExperienceProvider>
        <div className="grain" aria-hidden="true" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
