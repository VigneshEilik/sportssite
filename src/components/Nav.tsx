"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Menu, X, ChevronDown, ArrowRight, Phone } from "lucide-react";
import { NAV, SITE } from "@/data/site";
import { search, type SearchItem } from "@/lib/search";
import { Logo } from "./Logo";

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const [res, setRes] = useState<SearchItem[]>([]);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  useEffect(() => setRes(search(q)), [q]);
  const quick = ["Running shoes", "Cricket bat", "Football", "Badminton racket", "Jerseys", "Yonex", "Dumbbell"];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] bg-ink/95 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Search SV SPORTS"
    >
      <div className="container-x pt-8">
        <div className="flex justify-end">
          <button onClick={onClose} className="viewer-btn text-white" aria-label="Close search"><X /></button>
        </div>
        <div className="mx-auto mt-10 max-w-3xl">
          <label className="kicker text-neon" htmlFor="site-search">Search sports, products, brands</label>
          <div className="mt-4 flex items-center gap-4 border-b border-white/20 pb-4">
            <Search className="text-white/50" />
            <input
              id="site-search"
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Try “running shoes” or “cricket”"
              className="display w-full bg-transparent text-4xl text-white outline-none placeholder:text-white/20 md:text-6xl"
            />
          </div>
          {!q && (
            <div className="mt-8 flex flex-wrap gap-2">
              {quick.map((t) => (
                <button key={t} onClick={() => setQ(t)} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 hover:border-neon hover:text-neon">
                  {t}
                </button>
              ))}
            </div>
          )}
          <ul className="mt-6 max-h-[55vh] divide-y divide-white/10 overflow-y-auto">
            {res.map((r) => (
              <li key={r.href}>
                <Link href={r.href} onClick={onClose} className="group flex items-center justify-between py-4">
                  <span>
                    <span className="mr-3 rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white/60">{r.type}</span>
                    <span className="text-lg text-white group-hover:text-neon">{r.title}</span>
                  </span>
                  <ArrowRight className="text-white/30 transition group-hover:translate-x-1 group-hover:text-neon" size={18} />
                </Link>
              </li>
            ))}
            {q && !res.length && <li className="py-6 text-white/50">No results for “{q}”. Try a sport, product type or brand.</li>}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    setMobile(false);
    setOpen(null);
  }, [path]);
  useEffect(() => {
    document.body.style.overflow = mobile || searching ? "hidden" : "";
  }, [mobile, searching]);

  const enter = (l: string) => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(l);
  };
  const leave = () => {
    timer.current = setTimeout(() => setOpen(null), 160);
  };
  const active = (href: string) => (href === "/" ? path === "/" : path?.startsWith(href));
  const current = NAV.find((n) => n.label === open);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-ink/85 py-3 shadow-[0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl" : "bg-gradient-to-b from-black/60 to-transparent py-5"}`}
        onMouseLeave={leave}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Logo />
          <nav className="hidden xl:block" aria-label="Main">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.label} onMouseEnter={() => (n.mega ? enter(n.label) : setOpen(null))}>
                  <Link
                    href={n.href}
                    className={`flex items-center gap-1 rounded-full px-3 py-2 text-[13px] font-semibold tracking-wide transition ${active(n.href) ? "text-neon" : "text-white/80 hover:text-white"}`}
                    aria-expanded={n.mega ? open === n.label : undefined}
                    onFocus={() => n.mega && enter(n.label)}
                  >
                    {n.label}
                    {n.mega && <ChevronDown size={13} className={`transition ${open === n.label ? "rotate-180" : ""}`} />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setSearching(true)} className="viewer-btn text-white" aria-label="Open search"><Search size={19} /></button>
            <a href={SITE.phoneHref} className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-ink transition hover:bg-neon md:flex">
              <Phone size={14} /> Call us
            </a>
            <button onClick={() => setMobile(true)} className="viewer-btn text-white xl:hidden" aria-label="Open menu"><Menu /></button>
          </div>
        </div>

        <AnimatePresence>
          {current?.mega && (
            <motion.div
              key={current.label}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-x-0 top-full hidden border-t border-white/5 bg-ink/95 backdrop-blur-xl xl:block"
              onMouseEnter={() => enter(current.label)}
              onMouseLeave={leave}
            >
              <div className="container-x grid grid-cols-12 gap-10 py-10">
                <div className="col-span-3">
                  <p className="kicker text-flame">{current.label}</p>
                  <p className="display mt-3 text-5xl text-white">{current.label === "Sports" ? "Choose your game" : `Explore ${current.label}`}</p>
                  <Link href={current.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-neon">
                    View all <ArrowRight size={16} />
                  </Link>
                </div>
                <div className="col-span-9 grid grid-cols-4 gap-8">
                  {current.mega.map((g) => (
                    <div key={g.title}>
                      <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.25em] text-white/40">{g.title}</p>
                      <ul className="space-y-2.5">
                        {g.links.map((l) => (
                          <li key={l.href}>
                            <Link href={l.href} className="group inline-flex items-center gap-2 text-[15px] text-white/80 transition hover:text-white">
                              <span className="h-px w-0 bg-neon transition-all group-hover:w-4" />
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 z-[70] overflow-y-auto bg-ink"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-x flex items-center justify-between py-5">
              <Logo />
              <button onClick={() => setMobile(false)} className="viewer-btn text-white" aria-label="Close menu"><X /></button>
            </div>
            <ul className="container-x pb-16">
              {NAV.map((n, i) => (
                <motion.li
                  key={n.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.04 }}
                  className="border-b border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <Link href={n.href} className="display block py-4 text-4xl text-white">{n.label}</Link>
                    {n.mega && (
                      <button onClick={() => setMobileSub(mobileSub === n.label ? null : n.label)} className="viewer-btn text-white" aria-label={`Expand ${n.label}`}>
                        <ChevronDown className={`transition ${mobileSub === n.label ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {n.mega && mobileSub === n.label && (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pb-5">
                      {n.mega.flatMap((g) => g.links).map((l) => (
                        <Link key={l.href + l.label} href={l.href} className="py-1 text-sm text-white/70 hover:text-neon">{l.label}</Link>
                      ))}
                    </div>
                  )}
                </motion.li>
              ))}
              <li className="mt-8 flex flex-wrap gap-3">
                <a href={SITE.phoneHref} className="btn btn-primary"><Phone size={16} /> {SITE.phone}</a>
                <a href={SITE.whatsappHref} className="btn btn-ghost" target="_blank" rel="noreferrer">WhatsApp</a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{searching && <SearchOverlay onClose={() => setSearching(false)} />}</AnimatePresence>
    </>
  );
}
