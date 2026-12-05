import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: { absolute: "Product Highlights – Design Details | SV SPORTS Coimbatore" },
  description: "A closer look at standout products and the technology behind them — from willow grades and stud plates to racket balance and compression fits.",
  alternates: { canonical: "/products/highlights/" },
  openGraph: {
    title: "Product Highlights – Design Details | SV SPORTS Coimbatore",
    description: "A closer look at standout products and the technology behind them — from willow grades and stud plates to racket balance and compression fits.",
    url: "/products/highlights/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: {
    card: "summary",
    title: "Product Highlights – Design Details | SV SPORTS Coimbatore",
    description: "A closer look at standout products and the technology behind them — from willow grades and stud plates to racket balance and compression fits.",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
    { "@type": "ListItem", position: 2, name: "All Products", item: "https://sportssite-one.vercel.app/products/" },
    { "@type": "ListItem", position: 3, name: "Product Highlights", item: "https://sportssite-one.vercel.app/products/highlights/" },
  ],
};

export default function Highlights() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <ProductListPage
        title="Product Highlights"
        kicker="Engineering Up Close"
        headline="Design details that matter."
        intro="A closer look at standout products and the technology behind them — from willow grades and stud plates to racket balance and compression fits."
        products={PRODUCTS.filter((p) => p.highlight)}
        model={{ kind: "badmintonRacket", color: "#1a1a1a", accent: "#C6FF35" }}
        accent="silver"
        current="/products/highlights/"
        sectionTitle="Spotlight products"
      />
    </>
  );
}
