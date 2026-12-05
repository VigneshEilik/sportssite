import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/CollectionPage";
import { ALL_COLLECTIONS, getCollection } from "@/data/collections";

export const dynamicParams = false;

const SITE_URL = "https://sportssite-one.vercel.app";
const SITE_NAME = "SV SPORTS";

function shortDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.\-]+$/, "") + "…";
}

export function generateStaticParams() {
  return ALL_COLLECTIONS.filter((c) => c.group === "sportswear").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection("sportswear", (await params).slug);
  if (!c) return {};
  const description = shortDescription(c.intro);
  const url = `${SITE_URL}/sportswear/${c.slug}/`;
  return {
    title: c.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${c.title} | ${SITE_NAME} Coimbatore`,
      description,
      url,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title: `${c.title} | ${SITE_NAME} Coimbatore`,
      description,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection("sportswear", (await params).slug);
  if (!c) notFound();
  const url = `${SITE_URL}/sportswear/${c.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: c.title,
        description: shortDescription(c.intro),
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Sportswear", item: `${SITE_URL}/sportswear/` },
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
