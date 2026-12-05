import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const siteUrl = "https://sportssite-one.vercel.app";
const siteDescription =
  "SV SPORTS in Coimbatore: an immersive 3D showcase of sports footwear, sportswear and equipment for cricket, football, running, badminton, gym and more.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "SV SPORTS — Where Passion Meets Performance | Coimbatore", template: "%s | SV SPORTS Coimbatore" },
  description: siteDescription,
  keywords: ["SV Sports", "sports store Coimbatore", "cricket bats", "football boots", "running shoes", "badminton rackets", "sportswear"],
  openGraph: {
    title: "SV SPORTS — Where Passion Meets Performance | Coimbatore",
    description: siteDescription,
    type: "website",
    siteName: "SV SPORTS Coimbatore",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "SV SPORTS — Where Passion Meets Performance | Coimbatore",
    description: siteDescription,
  },
};

export const viewport: Viewport = { themeColor: "#080808" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SV SPORTS",
  url: siteUrl,
  description: siteDescription,
  areaServed: "Coimbatore",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SV SPORTS Coimbatore",
  url: siteUrl,
  inLanguage: "en-IN",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anton.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c") }}
        />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-neon focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
