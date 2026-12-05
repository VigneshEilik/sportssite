import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRANDS } from "@/data/brands";
import { productsForBrand } from "@/data/products";
import { BRAND_DISCLAIMER } from "@/data/site";
import { PageHero, LightSection, SectionHeading, CtaBand } from "@/components/ui";
import { ProductArt } from "@/components/ProductArt";
import { Stagger, StaggerItem } from "@/components/motion";

const PAGE_TITLE = "All Sports Brands in Coimbatore | SV SPORTS";
const PAGE_DESCRIPTION = "Explore 17 sports brands at SV SPORTS Coimbatore, from Nike, Puma and Adidas to trusted Indian names. Compare them side by side in one showroom.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/brands/" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/brands/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: { card: "summary", title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const SITE_ROOT = "https://sportssite-one.vercel.app";

export default function BrandsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ROOT}/` },
          { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_ROOT}/brands/` },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "All Brands",
        url: `${SITE_ROOT}/brands/`,
        description: PAGE_DESCRIPTION,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: BRANDS.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            url: `${SITE_ROOT}/brands/${b.slug}/`,
          })),
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        kicker="17 Brands"
        title="All Brands"
        headline="Global names. Local store."
        intro="International performance brands and trusted Indian sports names, side by side in one Coimbatore showroom — so you can compare and choose properly."
        crumbs={[{ label: "Brands" }]}
        model={{ kind: "boot", color: "#f2f2f2", accent: "#C6FF35" }}
        accent="neon"
      />
      <LightSection>
        <div className="container-x">
          <SectionHeading kicker="Brand showcase" title="Choose a brand" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((b) => (
              <StaggerItem key={b.slug}>
                <Link href={`/brands/${b.slug}/`} className="group card-lift relative flex h-full items-center gap-5 overflow-hidden rounded-3xl bg-white p-6">
                  <div className="bg-studio grid h-28 w-28 shrink-0 place-items-center rounded-2xl">
                    <ProductArt spec={b.model} className="h-20 w-20 transition duration-500 group-hover:scale-110" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">{b.origin}</p>
                    <h3 className="display text-4xl">{b.name}</h3>
                    <p className="mt-1 text-sm text-ink/60">{b.known}</p>
                    <p className="mt-2 text-xs font-semibold text-flame">{productsForBrand(b.slug).length} showcased products</p>
                  </div>
                  <ArrowUpRight className="absolute right-5 top-5 text-ink/30 transition group-hover:rotate-45 group-hover:text-flame" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-12 max-w-3xl text-sm text-ink/70">
            SV SPORTS shows 17 sports brands in its Coimbatore showroom, from international performance names to trusted Indian sports names. Each brand has its own page listing the products we showcase, so you can compare and choose properly.
          </p>
          <p className="mt-3 max-w-3xl text-sm text-ink/70">
            Prefer to start from the product instead? See <Link href="/products/" className="font-semibold text-flame underline">all products</Link> in one place.
          </p>
          <p className="mt-6 max-w-3xl text-sm text-ink/50">{BRAND_DISCLAIMER}</p>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
