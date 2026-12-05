"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Product } from "@/data/types";
import { getBrand } from "@/data/brands";
import { whatsappLink } from "@/data/site";
import ProductViewer from "../three/ProductViewer";
import { ProductArt } from "../ProductArt";

/** Interactive 3D product switcher. */
export function Showcase({ products, wheelZoom = false }: { products: Product[]; wheelZoom?: boolean }) {
  const [i, setI] = useState(0);
  const p = products[i];
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
      <div className="order-2 flex flex-col lg:order-1">
        <AnimatePresence mode="wait">
          <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            <p className="kicker text-neon">{getBrand(p.brand)?.name} · {p.category}</p>
            <h3 className="display mt-3 text-5xl text-white md:text-6xl">{p.name}</h3>
            <p className="mt-4 text-white/65">{p.description}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {Object.entries(p.specs).slice(0, 4).map(([k, v]) => (
                <div key={k} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">{k}</dt>
                  <dd className="mt-1 text-sm font-semibold text-white">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/products/${p.id}/`} className="btn btn-neon">Explore product <ArrowUpRight size={16} /></Link>
              <a href={whatsappLink(`Hi SV SPORTS, I'm interested in ${p.name}.`)} target="_blank" rel="noreferrer" className="btn btn-ghost"><MessageCircle size={16} /> Enquire</a>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="no-scrollbar mt-10 flex gap-3 overflow-x-auto pb-2" role="tablist" aria-label="Choose a product to view in 3D">
          {products.map((x, k) => (
            <button
              key={x.id}
              role="tab"
              aria-selected={k === i}
              aria-label={x.name}
              onClick={() => setI(k)}
              className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl border transition ${k === i ? "border-neon bg-neon/10" : "border-white/10 bg-white/[0.03] hover:border-white/30"}`}
            >
              <ProductArt spec={x.model} className="h-14 w-14" />
            </button>
          ))}
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <ProductViewer spec={p.model} className="h-[460px] md:h-[600px]" label={p.category} wheelZoom={wheelZoom} />
      </div>
    </div>
  );
}
