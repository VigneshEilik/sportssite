import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = { title: "New Arrivals", description: "The latest additions to the SV SPORTS showroom — new footwear, apparel and equipment for the season ahead." };

export default function NewArrivals() {
  return (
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
  );
}
