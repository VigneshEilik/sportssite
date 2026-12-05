import type { Metadata } from "next";
import { GroupIndex } from "@/components/CollectionPage";
import { GROUP_META } from "@/data/collections";

export const metadata: Metadata = {
  title: GROUP_META.sports.title,
  description: GROUP_META.sports.intro,
  alternates: { canonical: "/sports/" },
  openGraph: {
    title: GROUP_META.sports.title,
    description: GROUP_META.sports.intro,
    url: "/sports/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: {
    card: "summary_large_image",
    title: GROUP_META.sports.title,
    description: GROUP_META.sports.intro,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Sports", item: "https://sportssite-one.vercel.app/sports/" },
  ],
};

export default function SportsIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <GroupIndex group="sports" />
    </>
  );
}
