import type { Metadata } from "next";
import { Inter, Syne, IBM_Plex_Mono } from "next/font/google";
import { identity } from "@/lib/site-data";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const syne = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-syne" });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ansonseer · ANSON WORLD — an explorable digital self",
  description:
    "The site of Ansonseer (Anson Sun), forward deployed AI engineer and writer of DEADNOTE. Part portfolio, part autobiography, part philosophy archive.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    siteName: "Ansonseer · ANSON WORLD",
    title: "ANSON WORLD — an explorable digital self",
    description:
      "Two versions of one person, and the worlds between them. You don't browse it. You enter it.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og.jpg"],
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: identity.name,
      alternateName: identity.handle,
      url: SITE_URL,
      image: `${SITE_URL}/avatar.jpg`,
      email: `mailto:${identity.email}`,
      jobTitle: identity.role,
      description: identity.oneLiner,
      knowsAbout: ["Forward deployed engineering", "AI agents", "Warehouse operations"],
      address: { "@type": "PostalAddress", addressLocality: "Sydney", addressCountry: "AU" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "The University of Queensland" },
      sameAs: [identity.github, identity.x],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "ANSON WORLD",
      alternateName: identity.handle,
      url: SITE_URL,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${plexMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
      </body>
    </html>
  );
}
