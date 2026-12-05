import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import { Gallery3D } from "@/components/Galleries";
import { SplitHeading } from "@/components/motion";

export const metadata: Metadata = { title: "Interactive 3D Product Gallery", description: "Explore SV SPORTS products in real-time 3D — rotate, zoom and switch angles." };

export default function Gallery3DPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-24 pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(198,255,53,0.10),transparent_50%)]" />
        <div className="container-x relative">
          <Breadcrumbs items={[{ label: "Gallery", href: "/gallery/" }, { label: "3D Product Gallery" }]} />
          <p className="kicker mt-8 text-neon">Interactive 3D studio</p>
          <SplitHeading as="h1" text="3D Product Gallery" className="display mt-4 text-6xl text-white md:text-8xl" />
          <p className="mt-5 max-w-2xl text-lg text-white/65">Every product here is a live 3D model built for the web. Drag to rotate 360°, scroll or pinch to zoom, and use the angle buttons for front, side, back and top views.</p>
          <div className="mt-12">
            <Gallery3D products={PRODUCTS} />
          </div>
          <p className="mt-6 text-xs text-white/40">Models are stylised representations of each product type, not exact replicas of branded products.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
