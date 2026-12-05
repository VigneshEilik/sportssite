"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LayoutGrid, Rows3 } from "lucide-react";
import type { Product } from "@/data/types";
import { BRANDS } from "@/data/brands";
import { ProductCard } from "./ProductCard";

/** Filterable product grid (category + brand), frontend only. */
export function ProductBrowser({ products, dark = false, showFilters = true }: { products: Product[]; dark?: boolean; showFilters?: boolean }) {
  const [cat, setCat] = useState("All");
  const [brand, setBrand] = useState("All");
  const [dense, setDense] = useState(false);

  const cats = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const brands = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.brand)))], [products]);
  const list = products.filter((p) => (cat === "All" || p.category === cat) && (brand === "All" || p.brand === brand));
  const bname = (s: string) => (s === "All" ? "All brands" : BRANDS.find((b) => b.slug === s)?.name ?? s);

  const chip = (on: boolean) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
      on ? (dark ? "bg-neon text-ink" : "bg-ink text-white") : dark ? "bg-white/5 text-white/70 hover:bg-white/10" : "bg-white text-ink/70 hover:bg-ink/5"
    }`;

  return (
    <div>
      {showFilters && products.length > 3 && (
        <div className="mb-8 space-y-3">
          {cats.length > 2 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
              {cats.map((c) => (
                <button key={c} onClick={() => setCat(c)} className={chip(cat === c)} aria-pressed={cat === c}>{c}</button>
              ))}
            </div>
          )}
          <div className="flex items-center justify-between gap-4">
            <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by brand">
              {brands.length > 2 &&
                brands.map((b) => (
                  <button key={b} onClick={() => setBrand(b)} className={`${chip(brand === b)} !normal-case !tracking-normal`} aria-pressed={brand === b}>{bname(b)}</button>
                ))}
            </div>
            <div className={`hidden shrink-0 items-center gap-1 rounded-full p-1 md:flex ${dark ? "bg-white/5" : "bg-white"}`}>
              <button onClick={() => setDense(false)} className={`viewer-btn ${!dense ? "text-flame" : ""}`} aria-label="Large grid"><Rows3 size={16} /></button>
              <button onClick={() => setDense(true)} className={`viewer-btn ${dense ? "text-flame" : ""}`} aria-label="Dense grid"><LayoutGrid size={16} /></button>
            </div>
          </div>
          <p className={`text-sm ${dark ? "text-white/50" : "text-ink/50"}`}>{list.length} products</p>
        </div>
      )}
      <motion.div layout className={`grid gap-5 sm:grid-cols-2 ${dense ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.35 }}>
              <ProductCard p={p} dark={dark} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {!list.length && <p className="py-10 text-center opacity-60">No products match these filters.</p>}
    </div>
  );
}
