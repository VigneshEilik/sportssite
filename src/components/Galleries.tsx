"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Rotate3d, ArrowUpRight, Play, Maximize2 } from "lucide-react";
import type { Product, ModelSpec } from "@/data/types";
import { BRANDS, getBrand } from "@/data/brands";
import { ProductArt } from "./ProductArt";
import { Showcase } from "./home/Showcase";
import FloatingModel from "./three/FloatingModel";

const groupOf = (p: Product) =>
  p.tags.some((t) => t.startsWith("footwear/")) ? "Footwear" : p.tags.some((t) => t.startsWith("sportswear/")) ? "Sportswear" : "Equipment";

const BGS = ["bg-ink", "bg-flame", "bg-neon", "bg-[#1b1d22]", "bg-white", "bg-[#2a1208]"];
const DARK_BG = new Set(["bg-ink", "bg-flame", "bg-[#1b1d22]", "bg-[#2a1208]"]);

/** Masonry lookbook with filters and a full-screen lightbox. */
export function LookbookGallery({ products }: { products: Product[] }) {
  const [group, setGroup] = useState("All");
  const [brand, setBrand] = useState("All");
  const [masonry, setMasonry] = useState(true);
  const [open, setOpen] = useState<number | null>(null);

  const list = useMemo(
    () => products.filter((p) => (group === "All" || groupOf(p) === group) && (brand === "All" || p.brand === brand)),
    [products, group, brand],
  );
  const brands = ["All", ...Array.from(new Set(products.map((p) => p.brand)))];

  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + list.length) % list.length)), [list.length]);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  const chip = (on: boolean) => `whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${on ? "bg-ink text-white" : "bg-white text-ink/70 hover:bg-ink/5"}`;
  const cur = open !== null ? list[open] : null;

  return (
    <div>
      <div className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {["All", "Footwear", "Sportswear", "Equipment"].map((g) => (
              <button key={g} onClick={() => setGroup(g)} className={chip(group === g)} aria-pressed={group === g}>{g}</button>
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => setMasonry(true)} className={chip(masonry)} aria-pressed={masonry}>Masonry</button>
            <button onClick={() => setMasonry(false)} className={chip(!masonry)} aria-pressed={!masonry}>Grid</button>
          </div>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by brand">
          {brands.map((b) => (
            <button key={b} onClick={() => setBrand(b)} className={`${chip(brand === b)} !normal-case !tracking-normal`} aria-pressed={brand === b}>
              {b === "All" ? "All brands" : BRANDS.find((x) => x.slug === b)?.name}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className={masonry ? "columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4" : "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const bg = BGS[i % BGS.length];
            const dark = DARK_BG.has(bg);
            const tall = masonry && i % 3 === 0;
            return (
              <motion.button
                layout
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setOpen(i)}
                className={`group relative block w-full break-inside-avoid overflow-hidden rounded-3xl text-left ${bg} ${dark ? "text-white" : "text-ink"} ${tall ? "aspect-[3/4.4]" : masonry && i % 3 === 1 ? "aspect-square" : "aspect-[4/3.6]"}`}
                aria-label={`View ${p.name} full screen`}
              >
                <span aria-hidden="true" className={`display absolute -left-2 top-2 whitespace-nowrap text-[5.5rem] leading-none ${dark ? "text-white/[0.07]" : "text-black/[0.07]"}`}>{p.category}</span>
                <ProductArt spec={p.model} className="absolute inset-0 m-auto h-[70%] w-[70%] transition duration-700 group-hover:-rotate-6 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 opacity-90 transition group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">{getBrand(p.brand)?.name}</p>
                  <p className="font-bold leading-tight">{p.name}</p>
                </div>
                <Maximize2 size={16} className="absolute right-4 top-4 opacity-0 transition group-hover:opacity-80" />
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {cur && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-xl" role="dialog" aria-modal="true" aria-label={cur.name}>
            <div className="flex items-center justify-between p-5 text-white">
              <p className="text-sm text-white/50">{(open ?? 0) + 1} / {list.length}</p>
              <button onClick={() => setOpen(null)} className="viewer-btn" aria-label="Close"><X /></button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-14">
              <button onClick={() => step(-1)} className="viewer-btn absolute left-3 text-white md:left-8" aria-label="Previous"><ChevronLeft size={28} /></button>
              <AnimatePresence mode="wait">
                <motion.div key={cur.id} initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.35 }} className="grid w-full max-w-5xl items-center gap-8 md:grid-cols-2">
                  <div className="bg-studio aspect-square rounded-[2rem]">
                    <ProductArt spec={cur.model} className="h-full w-full p-12" />
                  </div>
                  <div className="text-white">
                    <p className="kicker text-neon">{getBrand(cur.brand)?.name} · {cur.category}</p>
                    <h3 className="display mt-3 text-5xl">{cur.name}</h3>
                    <p className="mt-4 text-white/65">{cur.description}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link href={`/products/${cur.id}/`} className="btn btn-neon">Product details <ArrowUpRight size={16} /></Link>
                      <Link href={`/products/${cur.id}/#viewer`} className="btn btn-ghost"><Rotate3d size={16} /> View in 3D</Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              <button onClick={() => step(1)} className="viewer-btn absolute right-3 text-white md:right-8" aria-label="Next"><ChevronRight size={28} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** 3D gallery: filter, then explore any product in the live viewer. */
export function Gallery3D({ products }: { products: Product[] }) {
  const [group, setGroup] = useState("Equipment");
  const list = products.filter((p) => groupOf(p) === group);
  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter 3D gallery">
        {["Equipment", "Footwear", "Sportswear"].map((g) => (
          <button key={g} onClick={() => setGroup(g)} aria-pressed={group === g} className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wider ${group === g ? "bg-neon text-ink" : "border border-white/15 text-white/70"}`}>
            {g} <span className="opacity-60">({products.filter((p) => groupOf(p) === g).length})</span>
          </button>
        ))}
      </div>
      <Showcase key={group} products={list} wheelZoom />
    </div>
  );
}

export type Reel = { title: string; sub: string; spec: ModelSpec; length: string };

/** Real-time 3D motion reels (rendered live, not video files). */
export function ReelGallery({ reels }: { reels: Reel[] }) {
  const [open, setOpen] = useState<Reel | null>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reels.map((r, i) => (
          <button key={r.title} onClick={() => setOpen(r)} className={`group relative overflow-hidden rounded-3xl text-left ${i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}`} aria-label={`Play reel: ${r.title}`}>
            <div className={`bg-studio relative ${i === 0 ? "aspect-square sm:aspect-auto sm:h-full sm:min-h-[520px]" : "aspect-video"}`}>
              <ProductArt spec={r.spec} className="absolute inset-0 m-auto h-2/3 w-2/3 transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent" />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-flame text-white shadow-[0_0_40px_rgba(255,91,36,0.6)] transition group-hover:scale-110">
                <Play fill="currentColor" />
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white/80">{r.length}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon">{r.sub}</p>
                <p className="display mt-1 text-3xl">{r.title}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] flex flex-col bg-ink" role="dialog" aria-modal="true" aria-label={open.title}>
            <div className="flex items-center justify-between p-5 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon">{open.sub} · Real-time 3D</p>
                <p className="display text-3xl">{open.title}</p>
              </div>
              <button onClick={() => setOpen(null)} className="viewer-btn" aria-label="Close"><X /></button>
            </div>
            <div className="bg-studio relative flex-1">
              <FloatingModel spec={open.spec} className="absolute inset-0" scale={1.25} eager />
              <p className="absolute inset-x-0 bottom-6 text-center text-xs uppercase tracking-[0.25em] text-white/40">Drag to interact · Esc to close</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
