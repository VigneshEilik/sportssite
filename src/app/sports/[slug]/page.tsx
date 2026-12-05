import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/CollectionPage";
import { ALL_COLLECTIONS, getCollection } from "@/data/collections";

export const dynamicParams = false;

const SITE_URL = "https://sportssite-one.vercel.app";
const BRAND = "SV SPORTS";
const BRAND_FULL = "SV SPORTS Coimbatore";

// Keeps the meta description inside the recommended length without cutting a word in half.
function shortDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const window = clean.slice(0, max);
  const lastSentence = window.lastIndexOf(". ");
  if (lastSentence >= 100) return window.slice(0, lastSentence + 1);
  const lastSpace = window.lastIndexOf(" ");
  return window.slice(0, lastSpace > 0 ? lastSpace : max - 1).replace(/[\s,;:.\-–—]+$/, "") + "…";
}

export function generateStaticParams() {
  return ALL_COLLECTIONS.filter((c) => c.group === "sports").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection("sports", (await params).slug);
  if (!c) return {};
  const description = shortDescription(c.intro);
  const path = `/sports/${c.slug}/`;
  const url = `${SITE_URL}${path}`;
  return {
    title: c.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${c.title} | ${BRAND_FULL}`,
      description,
      url,
      type: "website",
      siteName: BRAND,
    },
    twitter: {
      card: "summary",
      title: `${c.title} | ${BRAND_FULL}`,
      description,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection("sports", (await params).slug);
  if (!c) notFound();
  const url = `${SITE_URL}/sports/${c.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: c.title,
        description: shortDescription(c.intro),
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: BRAND, url: SITE_URL },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Sports", item: `${SITE_URL}/sports/` },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <CollectionPage c={c} />
    </>
  );
}
