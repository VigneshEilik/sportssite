import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { PageHero, LightSection, CtaBand } from "@/components/ui";
import { LookbookGallery } from "@/components/Galleries";

export const metadata: Metadata = { title: "Sports Gallery", description: "The SV SPORTS lookbook — browse footwear, sportswear and equipment." };

export default function GalleryPage() {
  return (
    <>
      <PageHero kicker="The Lookbook" title="Sports Gallery" headline="Gear, art-directed." intro="A lookbook of the SV SPORTS range. Filter by category or brand, open any piece full screen, then jump into its 3D view or product page." crumbs={[{ label: "Gallery" }]} model={{ kind: "basketball", color: "#d9661f", accent: "#111" }}>
        <div className="flex flex-wrap gap-3">
          <Link href="/gallery/3d/" className="btn btn-primary">3D product gallery</Link>
          <Link href="/gallery/video/" className="btn btn-ghost">Motion reels</Link>
        </div>
      </PageHero>
      <LightSection>
        <div className="container-x">
          <LookbookGallery products={PRODUCTS} />
          <p className="mt-10 text-sm text-ink/50">Gallery artwork is illustrated. Store and event photography can be added here as it becomes available.</p>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
