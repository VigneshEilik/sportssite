import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/CollectionPage";
import { ALL_COLLECTIONS, getCollection } from "@/data/collections";

export const dynamicParams = false;

const SITE_URL = "https://sportssite-one.vercel.app";
const SITE_NAME = "SV SPORTS";

function shorten(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:-]+$/, "") + "…";
}

export function generateStaticParams() {
  return ALL_COLLECTIONS.filter((c) => c.group === "equipment").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection("equipment", (await params).slug);
  if (!c) return {};
  const path = `/equipment/${c.slug}/`;
  const description = shorten(c.intro);
  return {
    title: c.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: c.title,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary",
      title: c.title,
      description,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection("equipment", (await params).slug);
  if (!c) notFound();
  const url = `${SITE_URL}/equipment/${c.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: c.title,
        description: c.intro,
        url,
        isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Equipment", item: `${SITE_URL}/equipment/` },
          { "@type": "ListItem", position: 3, name: c.title, item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CollectionPage c={c} />
    </>
  );
}
