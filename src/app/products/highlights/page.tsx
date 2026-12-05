import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = { title: "Product Highlights", description: "A closer look at standout products and the technology behind them — from willow grades and stud plates to racket balance and compression fits." };

export default function Highlights() {
  return (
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
  );
}
