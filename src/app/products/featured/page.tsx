import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

const PAGE_URL = "https://sportssite-one.vercel.app/products/featured/";
const PAGE_TITLE = "Featured Sports Products | SV SPORTS Coimbatore";
const PAGE_DESCRIPTION = "Staff picks across cricket, football, running, badminton and fitness — the products customers ask about most at our Coimbatore store.";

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
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://sportssite-one.vercel.app/products/" },
    { "@type": "ListItem", position: 3, name: "Featured Products", item: PAGE_URL },
  ],
};

export default function Featured() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductListPage
        title="Featured Products"
        kicker="Hand-Picked By Our Team"
        headline="The best of SV SPORTS."
        intro="Our team's picks across cricket, football, running, badminton and fitness — the products customers ask about most when they walk into our Coimbatore store."
        products={PRODUCTS.filter((p) => p.featured)}
        model={{ kind: "football", color: "#f4f4f4", accent: "#111" }}
        accent="orange"
        current="/products/featured/"
        sectionTitle="Staff picks"
      />
    </>
  );
}
