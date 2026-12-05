import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, MessageCircle, Phone, Mail, ArrowUpRight, Camera } from "lucide-react";
import { PRODUCTS, getProduct, relatedProducts } from "@/data/products";
import { getBrand } from "@/data/brands";
import { SPORTS, collectionHref } from "@/data/collections";
import { SITE, whatsappLink, mailLink } from "@/data/site";
import { Breadcrumbs, LightSection, SectionHeading, CtaBand } from "@/components/ui";
import { ProductCard } from "@/components/ProductCard";
import { ProductArt } from "@/components/ProductArt";
import { Reveal } from "@/components/motion";
import ProductViewer from "@/components/three/ProductViewer";

export const dynamicParams = false;

const SITE_ROOT = "https://sportssite-one.vercel.app";

function metaDescription(text: string) {
  const suffix = " Pricing and availability on request at SV SPORTS, Coimbatore.";
  let d = text.trim();
  if (d.length < 120) d = d + suffix;
  if (d.length <= 155) return d;
  const cut = d.slice(0, 154);
  const lastSpace = cut.lastIndexOf(" ");
  return cut.slice(0, lastSpace > 100 ? lastSpace : 154).replace(/[\s,;:.-]+$/, "") + "…";
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  const brandName = getBrand(p.brand)?.name;
  const title = brandName && !p.name.toLowerCase().includes(brandName.toLowerCase()) ? `${brandName} ${p.name}` : p.name;
  const description = metaDescription(p.description);
  const url = `${SITE_ROOT}/products/${p.id}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", siteName: "SV SPORTS" },
    twitter: { card: "summary", title, description },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  const brand = getBrand(p.brand);
  const sport = SPORTS.find((s) => s.slug === p.sport);
  const related = relatedProducts(p, 4);
  const msg = `Hi SV SPORTS, I'd like to know more about: ${p.name} (${brand?.name}, ${p.category}). Is it available, and in which sizes/colours?`;

  const pageUrl = `${SITE_ROOT}/products/${p.id}/`;
  const abs = (href: string) => (href.startsWith("/") ? `${SITE_ROOT}${href}` : href);
  const crumbs = [
    { name: "Products", url: abs("/products/") },
    ...(sport ? [{ name: sport.title, url: abs(collectionHref(sport)) }] : []),
    { name: p.name, url: pageUrl },
  ];
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    url: pageUrl,
    category: p.category,
    color: p.colorway,
    ...(brand?.name ? { brand: { "@type": "Brand", name: brand.name } } : {}),
    additionalProperty: Object.entries(p.specs).map(([k, v]) => ({
      "@type": "PropertyValue",
      name: k,
      value: String(v),
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
  const jsonLd = (data: object) => JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />
      <section className="relative bg-ink pb-20 pt-28 md:pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,91,36,0.12),transparent_55%)]" />
        <div className="container-x relative">
          <Breadcrumbs items={[{ label: "Products", href: "/products/" }, ...(sport ? [{ label: sport.title, href: collectionHref(sport) }] : []), { label: p.name }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
            <div id="viewer" className="scroll-mt-28">
              <ProductViewer spec={p.model} className="h-[480px] md:h-[640px]" label={p.category} />
              <p className="mt-3 text-xs text-white/40">The 3D model is a stylised real-time representation of this product type. The actual product&apos;s design, colours and branding will differ.</p>
            </div>
            <div>
              <Reveal>
                <Link href={`/brands/${p.brand}/`} className="kicker text-neon hover:underline">{brand?.name}</Link>
                <h1 className="display mt-3 text-5xl text-white md:text-6xl">{p.name}</h1>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider">
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/80">{p.category}</span>
                  {sport && <Link href={collectionHref(sport)} className="rounded-full bg-white/10 px-3 py-1.5 text-white/80 hover:bg-white/20">{sport.title}</Link>}
                  <span className="rounded-full bg-white/10 px-3 py-1.5 text-white/80">{p.colorway}</span>
                  {p.isNew && <span className="rounded-full bg-neon px-3 py-1.5 text-ink">New</span>}
                </div>
                <p className="mt-6 text-lg leading-relaxed text-white/70">{p.description}</p>
              </Reveal>
              {p.features.length > 0 && (
                <ul className="mt-6 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-white/80"><Check size={18} className="mt-0.5 shrink-0 text-neon" /> {f}</li>
                  ))}
                </ul>
              )}
              <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/50">Technical specifications</h2>
                <dl className="mt-4 divide-y divide-white/10">
                  {[["Brand", brand?.name ?? p.brand], ["Category", p.category], ...Object.entries(p.specs)].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 py-3 text-sm">
                      <dt className="text-white/50">{k}</dt>
                      <dd className="text-right font-semibold text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappLink(msg)} target="_blank" rel="noreferrer" className="btn btn-primary"><MessageCircle size={16} /> Enquire on WhatsApp</a>
                <a href={SITE.phoneHref} className="btn btn-ghost"><Phone size={16} /> Call</a>
                <a href={mailLink(`Enquiry: ${p.name}`, msg)} className="btn btn-ghost"><Mail size={16} /> Email</a>
              </div>
              <p className="mt-4 text-xs text-white/40">Not sold online. Pricing and availability on request.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-coal py-16">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="kicker text-flame">Product imagery</p>
              <h2 className="display mt-2 text-4xl text-white">Views & photos</h2>
            </div>
            <a href={whatsappLink(`Hi SV SPORTS, please share real photos of ${p.name}.`)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-neon">
              <Camera size={16} /> Request real photos of the in-stock model
            </a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[0, -18, 14, 32].map((r, i) => (
              <div key={i} className={`grid aspect-square place-items-center rounded-3xl ${i % 2 ? "bg-studio-light" : "bg-studio"}`}>
                <div style={{ transform: `rotate(${r}deg) scaleX(${i === 2 ? -1 : 1})` }} className="h-3/4 w-3/4">
                  <ProductArt spec={p.model} className="h-full w-full" />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-white/40">Illustrations. Real product photography can be added to this page as the store supplies it.</p>
        </div>
      </section>

      <LightSection>
        <div className="container-x">
          <SectionHeading kicker="You may also like" title="Related products" action={brand ? { label: `More from ${brand.name}`, href: `/brands/${brand.slug}/` } : undefined} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => <ProductCard key={r.id} p={r} />)}
          </div>
          {sport && (
            <Link href={collectionHref(sport)} className="mt-10 inline-flex items-center gap-2 font-semibold text-ink hover:text-flame">
              Explore all {sport.title.toLowerCase()} gear <ArrowUpRight size={16} />
            </Link>
          )}
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
