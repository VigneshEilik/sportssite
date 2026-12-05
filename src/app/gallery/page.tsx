import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { PageHero, LightSection, CtaBand } from "@/components/ui";
import { LookbookGallery } from "@/components/Galleries";

const GALLERY_DESCRIPTION = "Browse the SV SPORTS lookbook of footwear, sportswear and equipment. Filter by category or brand, then open the 3D view or product page.";

export const metadata: Metadata = {
  title: "Sports Gallery",
  description: GALLERY_DESCRIPTION,
  alternates: { canonical: "/gallery/" },
  openGraph: {
    title: "Sports Gallery | SV SPORTS Coimbatore",
    description: GALLERY_DESCRIPTION,
    url: "/gallery/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: { card: "summary" },
};

const galleryJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://sportssite-one.vercel.app/gallery/#webpage",
      url: "https://sportssite-one.vercel.app/gallery/",
      name: "Sports Gallery",
      description: GALLERY_DESCRIPTION,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "Gallery", item: "https://sportssite-one.vercel.app/gallery/" },
      ],
    },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }} />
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
          <h2 className="mt-10 text-xl font-semibold">Explore the full range</h2>
          <p className="mt-3 text-sm text-ink/70">Each piece in the lookbook links to its product page. You can also browse the full <Link href="/footwear/">footwear</Link>, <Link href="/sportswear/">sportswear</Link> and <Link href="/equipment/">equipment</Link> collections.</p>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
