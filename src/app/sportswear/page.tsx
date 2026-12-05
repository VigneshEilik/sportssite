import type { Metadata } from "next";
import Link from "next/link";
import { GroupIndex } from "@/components/CollectionPage";
import { GROUP_META } from "@/data/collections";

const SITE_URL = "https://sportssite-one.vercel.app";
const PAGE_TITLE = "Sportswear Coimbatore: Jerseys, Tracksuits | SV SPORTS";
const PAGE_DESCRIPTION =
  "Browse sportswear in Coimbatore at SV SPORTS: jerseys, tracksuits, compression wear and training kit for men, women and kids.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/sportswear/" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/sportswear/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: {
    card: "summary",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/sportswear/#webpage`,
      url: `${SITE_URL}/sportswear/`,
      name: PAGE_TITLE,
      description: GROUP_META.sportswear.intro,
      inLanguage: "en",
      isPartOf: { "@type": "WebSite", name: "SV SPORTS", url: `${SITE_URL}/` },
      breadcrumb: { "@id": `${SITE_URL}/sportswear/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/sportswear/#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Sportswear", item: `${SITE_URL}/sportswear/` },
      ],
    },
  ],
};

export default function SportswearIndex() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <GroupIndex group="sportswear" />
      <section className="mx-auto max-w-6xl px-6 pb-12">
        <p>
          Our sportswear range at SV SPORTS in Coimbatore covers jerseys, tracksuits, compression wear and training kit.
          Start with our <Link href="/sportswear/jerseys/">sports jerseys</Link>,{" "}
          <Link href="/sportswear/tracksuits/">tracksuits</Link> or{" "}
          <Link href="/sportswear/compression-wear/">compression wear</Link>.
        </p>
      </section>
    </>
  );
}
