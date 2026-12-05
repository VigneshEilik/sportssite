"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/types";
import { getBrand } from "@/data/brands";
import { ProductArt } from "../ProductArt";

gsap.registerPlugin(ScrollTrigger);

/** Pinned section that scrolls a product row horizontally as you scroll down. */
export function HorizontalGallery({ products }: { products: Product[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, scrub: 0.6, pin: true, invalidateOnRefresh: true },
      });
      gsap.utils.toArray<HTMLElement>(".hg-art").forEach((art) => {
        gsap.fromTo(art, { rotate: -14 }, { rotate: 10, ease: "none", scrollTrigger: { trigger: section.current, start: "top top", end: () => `+=${dist()}`, scrub: true } });
      });
      return () => tween.kill();
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} className="relative overflow-hidden bg-paper text-ink">
      <div className="flex min-h-screen flex-col justify-center py-20">
        <div className="container-x mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="kicker text-flame">The Lookbook</p>
            <h2 className="display mt-3 text-5xl md:text-8xl">Featured gear</h2>
          </div>
          <Link href="/products/featured/" className="btn btn-outline-dark hidden md:inline-flex">All featured <ArrowUpRight size={16} /></Link>
        </div>
        <div className="no-scrollbar overflow-x-auto md:overflow-visible">
          <div ref={track} className="flex w-max gap-6 px-[clamp(1.25rem,4vw,3.5rem)]">
            {products.map((p, i) => (
              <Link
                key={p.id}
                href={`/products/${p.id}/`}
                className="group relative flex h-[58vh] min-h-[420px] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:w-[420px]"
              >
                <div className="absolute inset-0 bg-studio" />
                <div className="relative flex items-start justify-between">
                  <span className="display text-7xl text-white/10">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/60">{p.category}</span>
                </div>
                <ProductArt spec={p.model} className="hg-art relative mx-auto h-[55%] w-auto transition duration-700 group-hover:scale-110" />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon">{getBrand(p.brand)?.name}</p>
                  <h3 className="mt-1 text-2xl font-bold">{p.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-white/60 group-hover:text-white">Explore product <ArrowUpRight size={14} /></p>
                </div>
              </Link>
            ))}
            <Link href="/products/" className="flex h-[58vh] min-h-[420px] w-[70vw] shrink-0 flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-ink/20 text-center sm:w-[340px]">
              <span className="display text-5xl">View all<br />products</span>
              <ArrowUpRight className="mt-4" size={32} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
