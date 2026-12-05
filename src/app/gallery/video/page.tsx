import type { Metadata } from "next";
import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { PageHero, LightSection, CtaBand } from "@/components/ui";
import { ReelGallery, type Reel } from "@/components/Galleries";

export const metadata: Metadata = {
  title: { absolute: "Video Gallery: Live 3D Sports Reels | SV SPORTS Coimbatore" },
  description: "Explore live 3D motion reels of footwear, cricket, football, badminton, boxing, fitness and basketball gear from SV SPORTS in Coimbatore.",
  alternates: { canonical: "/gallery/video/" },
  openGraph: {
    title: "Video Gallery: Live 3D Sports Reels | SV SPORTS Coimbatore",
    description: "Explore live 3D motion reels of footwear, cricket, football, badminton, boxing, fitness and basketball gear from SV SPORTS in Coimbatore.",
    url: "/gallery/video/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: {
    card: "summary",
    title: "Video Gallery: Live 3D Sports Reels | SV SPORTS Coimbatore",
    description: "Explore live 3D motion reels of footwear, cricket, football, badminton, boxing, fitness and basketball gear from SV SPORTS in Coimbatore.",
  },
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Gallery", item: "https://sportssite-one.vercel.app/gallery/" },
    { "@type": "ListItem", position: 3, name: "Video Gallery", item: "https://sportssite-one.vercel.app/gallery/video/" },
  ],
};

const REELS: Reel[] = [
  { title: "Run the city", sub: "Footwear", spec: { kind: "runner", color: "#121212", accent: "#FF5B24" }, length: "Live 3D" },
  { title: "Willow & leather", sub: "Cricket", spec: { kind: "cricketBat", color: "#e3c08d", accent: "#C6FF35" }, length: "Live 3D" },
  { title: "Match ball", sub: "Football", spec: { kind: "football", color: "#f4f4f4", accent: "#111" }, length: "Live 3D" },
  { title: "Smash", sub: "Badminton", spec: { kind: "badmintonRacket", color: "#1a1a1a", accent: "#C6FF35" }, length: "Live 3D" },
  { title: "Fight night", sub: "Boxing", spec: { kind: "glove", color: "#c8102e", accent: "#f5f5f5" }, length: "Live 3D" },
  { title: "Iron hour", sub: "Fitness", spec: { kind: "kettlebell", color: "#1b1b1b", accent: "#C6FF35" }, length: "Live 3D" },
  { title: "Court vision", sub: "Basketball", spec: { kind: "basketball", color: "#d9661f", accent: "#111" }, length: "Live 3D" },
];

export default function VideoGalleryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }} />
      <PageHero kicker="Motion Gallery" title="Video Gallery" headline="Sport in motion." intro="Cinematic motion reels rendered live in real-time 3D. Tap a reel to play it full screen and interact with the product." crumbs={[{ label: "Gallery", href: "/gallery/" }, { label: "Video Gallery" }]} model={{ kind: "volleyball", color: "#f5f5f5", accent: "#1f5fbf" }}>
        <a href={SITE.youtube} target="_blank" rel="noreferrer" className="btn btn-ghost"><PlayCircle size={16} /> Visit our YouTube</a>
      </PageHero>
      <LightSection>
        <div className="container-x">
          <ReelGallery reels={REELS} />
          <p className="mt-8 text-sm text-ink/50">These reels are rendered live in your browser, not recorded videos. Store, event and product videos can be added to this page as they are produced.</p>
          <section className="mt-10 max-w-3xl">
            <h2 className="text-2xl font-bold text-ink">About our live 3D reels</h2>
            <p className="mt-3 text-ink/70">Our video gallery shows seven SV SPORTS reels in real-time 3D: footwear, cricket, football, badminton, boxing, fitness and basketball. Tap any reel to play it full screen and interact with the product.</p>
            <p className="mt-3 text-ink/70">Want a closer look? Explore our <Link href="/gallery/3d/" className="underline">interactive 3D product gallery</Link>, or browse our <Link href="/sports/cricket/" className="underline">cricket</Link> and <Link href="/sports/football/" className="underline">football</Link> ranges.</p>
          </section>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
