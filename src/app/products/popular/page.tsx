import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = { title: "Popular Products", description: "The products our customers keep coming back for — trusted bats, shoes, balls and training gear that perform week after week." };

export default function Popular() {
  return (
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
  );
}
