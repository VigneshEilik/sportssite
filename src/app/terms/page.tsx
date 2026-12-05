import type { Metadata } from "next";
import Link from "next/link";
import { SITE, BRAND_DISCLAIMER } from "@/data/site";
import { Breadcrumbs, LightSection } from "@/components/ui";

const PAGE_URL = "https://sportssite-one.vercel.app/terms/";
const PAGE_TITLE = "Website Terms & Conditions | SV SPORTS Coimbatore";
const PAGE_DESCRIPTION = "Read the terms of use for the SV SPORTS showcase website in Coimbatore: product information, trademarks, purchases, external links and contact details.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Can I buy products through this website?",
    a: "No. This website is for information only. No products are sold, and no orders or payments are accepted through this website.",
  },
  {
    q: "Are the product images and details exact?",
    a: "Product descriptions and specifications are general and may differ from the exact models in stock. 3D models and card images are stylised illustrations of product types, not photographs or exact replicas. Prices are not listed; availability, pricing, sizes and colours must be confirmed with the store.",
  },
  {
    q: "How do I make a purchase from SV SPORTS?",
    a: "Any purchase happens directly with SV SPORTS in store or as agreed with our team, under the store's policies at that time, including exchanges and warranties.",
  },
  {
    q: "Is SV SPORTS responsible for third-party links?",
    a: "No. Links to third-party services (WhatsApp, Google Maps, social media) are provided for convenience. We are not responsible for their content or policies.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": PAGE_URL,
      url: PAGE_URL,
      name: PAGE_TITLE,
      description: PAGE_DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function TermsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-ink pb-14 pt-32">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
          <h1 className="display mt-6 text-6xl text-white md:text-8xl">Terms & Conditions</h1>
          <p className="mt-4 text-white/50">Last updated: December 2026</p>
        </div>
      </section>
      <LightSection>
        <article className="container-x prose-sv max-w-3xl">
          <h2>About this website</h2>
          <p>This website showcases products and categories available at SV SPORTS, {SITE.address}. It is for information only. No products are sold, and no orders or payments are accepted through this website.</p>
          <h2>Product information</h2>
          <p>Product descriptions and specifications are general and may differ from the exact models in stock. 3D models and card images are stylised illustrations of product types, not photographs or exact replicas. Prices are not listed; availability, pricing, sizes and colours must be confirmed with the store.</p>
          <h2>Trademarks</h2>
          <p>{BRAND_DISCLAIMER}</p>
          <h2>Purchases</h2>
          <p>Any purchase happens directly with SV SPORTS in store or as agreed with our team, under the store&apos;s policies at that time, including exchanges and warranties.</p>
          <h2>External links</h2>
          <p>Links to third-party services (WhatsApp, Google Maps, social media) are provided for convenience. We are not responsible for their content or policies.</p>
          <h2>Contact</h2>
          <p>Questions about these terms: {SITE.phone} · {SITE.email}</p>
          <p>You can also reach the team through our <Link href="/contact/">contact page</Link>.</p>
          <h2>Frequently asked questions</h2>
          {FAQS.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </article>
      </LightSection>
    </>
  );
}
