import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

const PAGE_URL = "https://sportssite-one.vercel.app/products/popular/";
const PAGE_TITLE = "Popular Bats, Shoes & Training Gear";
const PAGE_DESCRIPTION = "Coimbatore's favourites: the products our customers keep coming back for — trusted bats, shoes, balls and training gear that perform week after week.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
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

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "Products", item: "https://sportssite-one.vercel.app/products/" },
    { "@type": "ListItem", position: 3, name: "Popular Products", item: PAGE_URL },
  ],
};

export default function Popular() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <ProductListPage
        title="Popular Products"
        kicker="Coimbatore's Favourites"
        headline="What everyone's playing with."
        intro="The products our customers keep coming back for — trusted bats, shoes, balls and training gear that perform week after week."
        products={PRODUCTS.filter((p) => p.popular)}
        model={{ kind: "cricketBat", color: "#e3c08d", accent: "#C6FF35" }}
        accent="neon"
        current="/products/popular/"
        sectionTitle="Most enquired"
      />
    </>
  );
}
