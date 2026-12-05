import type { Metadata } from "next";
import { PlayCircle } from "lucide-react";
import { SITE } from "@/data/site";
import { PageHero, LightSection, CtaBand } from "@/components/ui";
import { ReelGallery, type Reel } from "@/components/Galleries";

export const metadata: Metadata = { title: "Video Gallery", description: "Real-time 3D motion reels from SV SPORTS." };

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
      <PageHero kicker="Motion Gallery" title="Video Gallery" headline="Sport in motion." intro="Cinematic motion reels rendered live in real-time 3D. Tap a reel to play it full screen and interact with the product." crumbs={[{ label: "Gallery", href: "/gallery/" }, { label: "Video Gallery" }]} model={{ kind: "volleyball", color: "#f5f5f5", accent: "#1f5fbf" }}>
        <a href={SITE.youtube} target="_blank" rel="noreferrer" className="btn btn-ghost"><PlayCircle size={16} /> Visit our YouTube</a>
      </PageHero>
      <LightSection>
        <div className="container-x">
          <ReelGallery reels={REELS} />
          <p className="mt-8 text-sm text-ink/50">These reels are rendered live in your browser, not recorded videos. Store, event and product videos can be added to this page as they are produced.</p>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
