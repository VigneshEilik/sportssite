import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { BRANDS, getBrand } from "@/data/brands";
import { productsForBrand } from "@/data/products";
import { BRAND_DISCLAIMER, whatsappLink } from "@/data/site";
import { PageHero, LightSection, DarkSection, SectionHeading, CtaBand } from "@/components/ui";
import { ProductBrowser } from "@/components/ProductBrowser";

export const dynamicParams = false;

const SITE_URL = "https://sportssite-one.vercel.app";
const SITE_NAME = "SV SPORTS";

// Trims the brand description to a search-friendly length without cutting mid-sentence where possible.
function shortDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [];
  let out = "";
  for (const s of sentences) {
    if ((out + s).trim().length > max) break;
    out += s;
  }
  out = out.trim();
  if (out.length >= 120) return out;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\-–]+$/, "") + "…";
}

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBrand((await params).slug);
  if (!b) return {};
  const title = `${b.name} Collection in Coimbatore | ${SITE_NAME}`;
  const description = shortDescription(b.description);
  const path = `/brands/${b.slug}/`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const products = productsForBrand(b.slug);
  const others = BRANDS.filter((x) => x.slug !== b.slug).slice(0, 8);
  const pageUrl = `${SITE_URL}/brands/${b.slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Brands", item: `${SITE_URL}/brands/` },
        { "@type": "ListItem", position: 3, name: b.name, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${b.name} collection at ${SITE_NAME}`,
      description: shortDescription(b.description),
      url: pageUrl,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        kicker={`Brand · ${b.origin}`}
        title={`${b.name}`}
        headline={`${b.name} collection at SV SPORTS`}
        intro={b.description}
        crumbs={[{ label: "Brands", href: "/brands/" }, { label: b.name }]}
        model={b.model}
      >
        <a href={whatsappLink(`Hi SV SPORTS, which ${b.name} products do you currently have in stock?`)} target="_blank" rel="noreferrer" className="btn btn-primary">
          <MessageCircle size={16} /> Ask about {b.name} stock
        </a>
      </PageHero>
      <DarkSection className="!py-16">
        <div className="container-x">
          <p className="kicker text-neon">{b.name} categories at SV SPORTS</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {b.categories.map((c) => (
              <span key={c} className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80">{c}</span>
            ))}
          </div>
          <p className="mt-6 text-white/60">Known for: <span className="text-white">{b.known}</span></p>
        </div>
      </DarkSection>
      <LightSection>
        <div className="container-x">
          <SectionHeading kicker={`${products.length} showcased`} title={`${b.name} products`} text="A selection of products in this brand's categories. Exact models in store change with the season — contact us for current stock." />
          <ProductBrowser products={products} />
          <p className="mt-12 max-w-3xl text-sm text-ink/50">{BRAND_DISCLAIMER}</p>
        </div>
      </LightSection>
      <DarkSection className="!py-16">
        <div className="container-x">
          <p className="kicker text-flame">Other brands</p>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {others.map((o) => (
              <Link key={o.slug} href={`/brands/${o.slug}/`} className="rounded-2xl border border-white/10 p-5 transition hover:border-neon">
                <p className="display text-2xl text-white">{o.name}</p>
                <p className="text-xs text-white/50">{o.known}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/60">
            Want to compare {b.name} with other labels? See <Link href="/brands/" className="text-white underline">all brands at SV SPORTS</Link>.
          </p>
        </div>
      </DarkSection>
      <CtaBand />
    </>
  );
}
