import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter_Tight } from "next/font/google";
import { site, works } from "@/content/site";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = "Tochukwu Kevin — Hyperrealist charcoal & graphite artist";
const description =
  "Tochukwu Kevin Jacobs is a Nigerian hyperrealist artist drawing in charcoal and graphite. 2nd Place, 2026 American Art Awards. Commissions open, with worldwide shipping.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — Tochukwu Kevin" },
  description,
  keywords: ["Tochukwu Kevin", "charcoal artist", "hyperrealism", "graphite drawing", "portrait commission", "Nigerian artist", "American Art Awards"],
  authors: [{ name: site.fullName }],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#0d0c0b" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.instagram],
  award: "2nd Place, Charcoal/Graphite Figure, 2026 American Art Awards",
  nationality: "Nigerian",
  subjectOf: works.map((w) => ({ "@type": "VisualArtwork", name: w.title, artMedium: w.medium, ...(w.year && { dateCreated: w.year }) })),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth">
      <body>
        <SmoothScroll />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
