import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

const PAGE_URL = "https://sportssite-one.vercel.app/products/new-arrivals/";
const PAGE_TITLE = "New Arrivals: Sports Footwear & Gear | SV SPORTS Coimbatore";
const PAGE_DESCRIPTION = "The latest additions to the SV SPORTS showroom in Coimbatore — new footwear, apparel and equipment for the season ahead. Browse what just landed.";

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
    { "@type": "ListItem", position: 2, name: "All Products", item: "https://sportssite-one.vercel.app/products/" },
    { "@type": "ListItem", position: 3, name: "New Arrivals", item: PAGE_URL },
  ],
};

export default function NewArrivals() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductListPage
        title="New Arrivals"
        kicker="Just Landed"
        headline="Fresh drops. First looks."
        intro="The latest additions to the SV SPORTS showroom — new footwear, apparel and equipment for the season ahead."
        products={PRODUCTS.filter((p) => p.isNew)}
        model={{ kind: "boot", color: "#151515", accent: "#C6FF35" }}
        accent="neon"
        current="/products/new-arrivals/"
        sectionTitle="New this season"
      />
    </>
  );
}
