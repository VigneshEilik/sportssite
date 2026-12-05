import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: { default: "SV SPORTS — Where Passion Meets Performance | Coimbatore", template: "%s | SV SPORTS Coimbatore" },
  description:
    "SV SPORTS, Coimbatore — an immersive 3D showcase of sports footwear, sportswear and equipment for cricket, football, running, badminton, gym and 20+ sports. Call 9876543210 to enquire.",
  keywords: ["SV Sports", "sports store Coimbatore", "cricket bats", "football boots", "running shoes", "badminton rackets", "sportswear"],
};

export const viewport: Viewport = { themeColor: "#080808" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${anton.variable} ${inter.variable}`}>
      <body>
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
