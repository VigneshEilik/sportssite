import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRANDS } from "@/data/brands";
import { productsForBrand } from "@/data/products";
import { BRAND_DISCLAIMER } from "@/data/site";
import { PageHero, LightSection, SectionHeading, CtaBand } from "@/components/ui";
import { ProductArt } from "@/components/ProductArt";
import { Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = { title: "All Brands", description: "Explore the sports brands showcased at SV SPORTS, Coimbatore." };

export default function BrandsPage() {
  return (
    <>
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
          <p className="mt-12 max-w-3xl text-sm text-ink/50">{BRAND_DISCLAIMER}</p>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
