import Link from "next/link";
import type { Product, ModelSpec } from "@/data/types";
import { PageHero, LightSection, CtaBand, SectionHeading } from "./ui";
import { ProductBrowser } from "./ProductBrowser";

const TABS = [
  { label: "All Products", href: "/products/" },
  { label: "Featured", href: "/products/featured/" },
  { label: "New Arrivals", href: "/products/new-arrivals/" },
  { label: "Popular", href: "/products/popular/" },
  { label: "Highlights", href: "/products/highlights/" },
];

export function ProductListPage({
  title,
  kicker,
  headline,
  intro,
  products,
  model,
  current,
  accent = "orange",
  sectionTitle,
}: {
  title: string;
  kicker: string;
  headline: string;
  intro: string;
  products: Product[];
  model: ModelSpec;
  current: string;
  accent?: "orange" | "neon" | "silver";
  sectionTitle: string;
}) {
  return (
    <>
      <PageHero
        kicker={kicker}
        title={title}
        headline={headline}
        intro={intro}
        crumbs={current === "/products/" ? [{ label: "Products" }] : [{ label: "Products", href: "/products/" }, { label: title }]}
        model={model}
        accent={accent}
      >
        <nav aria-label="Product views" className="no-scrollbar flex gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider ${t.href === current ? "bg-neon text-ink" : "border border-white/15 text-white/70 hover:text-white"}`}
            >
              {t.label}
            </Link>
          ))}
        </nav>
      </PageHero>
      <LightSection>
        <div className="container-x">
          <SectionHeading kicker={`${products.length} products`} title={sectionTitle} text="Every product can be explored in real-time 3D. Card images are illustrations — contact us for photos of the exact model in stock." />
          <ProductBrowser products={products} />
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
