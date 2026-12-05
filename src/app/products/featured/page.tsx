import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = { title: "Featured Products", description: "Our team's picks across cricket, football, running, badminton and fitness — the products customers ask about most when they walk into our Coimbatore store." };

export default function Featured() {
  return (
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
  );
}
