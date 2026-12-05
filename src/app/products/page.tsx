import type { Metadata } from "next";
import { ProductListPage } from "@/components/ProductListPage";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = { title: "All Products", description: "Browse the full SV SPORTS showcase — footwear, sportswear and equipment across more than twenty sports. Filter by category and brand, open any product in 3D and enquire instantly." };

export default function AllProducts() {
  return (
    <ProductListPage
      title="All Products"
      kicker="The Complete Showcase"
      headline="Every sport. Every level."
      intro="Browse the full SV SPORTS showcase — footwear, sportswear and equipment across more than twenty sports. Filter by category and brand, open any product in 3D and enquire instantly."
      products={PRODUCTS.filter(() => true)}
      model={{ kind: "runner", color: "#111", accent: "#FF5B24" }}
      accent="orange"
      current="/products/"
      sectionTitle="Browse everything"
    />
  );
}
