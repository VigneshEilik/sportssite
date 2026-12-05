import Link from "next/link";
import { ArrowUpRight, Rotate3d, MessageCircle } from "lucide-react";
import type { Product } from "@/data/types";
import { getBrand } from "@/data/brands";
import { whatsappLink } from "@/data/site";
import { ProductArt } from "./ProductArt";

export function ProductCard({ p, dark = false }: { p: Product; dark?: boolean }) {
  const brand = getBrand(p.brand);
  const badge = p.isNew ? "New" : p.featured ? "Featured" : p.popular ? "Popular" : null;
  const specs = Object.entries(p.specs).slice(0, 2);
  return (
    <article className={`group card-lift relative flex h-full flex-col overflow-hidden rounded-3xl ${dark ? "bg-coal text-white ring-1 ring-white/10" : "bg-white text-ink shadow-[0_1px_0_rgba(0,0,0,0.05)]"}`}>
      <Link href={`/products/${p.id}/`} className="relative block aspect-[4/3.4] overflow-hidden" aria-label={`Explore ${p.name}`}>
        <div className={`absolute inset-0 ${dark ? "bg-studio" : "bg-studio-light"}`} />
        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(circle at 50% 60%, ${p.model.accent ?? "#FF5B24"}33, transparent 60%)` }} />
        <ProductArt spec={p.model} className="relative h-full w-full p-8 transition duration-700 ease-out group-hover:-rotate-6 group-hover:scale-110" />
        {badge && (
          <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest ${badge === "New" ? "bg-neon text-ink" : "bg-ink text-white"}`}>{badge}</span>
        )}
        <span className="absolute right-4 top-4 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white/80">Illustration</span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className={`text-[11px] font-bold uppercase tracking-[0.2em] ${dark ? "text-white/50" : "text-ink/50"}`}>
          {brand?.name ?? p.brand} · {p.category}
        </p>
        <h3 className="mt-2 text-lg font-bold leading-snug">
          <Link href={`/products/${p.id}/`} className="hover:underline">{p.name}</Link>
        </h3>
        <p className={`mt-2 line-clamp-2 text-sm ${dark ? "text-white/60" : "text-ink/60"}`}>{p.description}</p>
        {specs.length > 0 && (
          <dl className={`mt-3 grid grid-cols-2 gap-2 text-xs ${dark ? "text-white/60" : "text-ink/60"}`}>
            {specs.map(([k, v]) => (
              <div key={k} className={`rounded-xl px-3 py-2 ${dark ? "bg-white/5" : "bg-paper"}`}>
                <dt className="font-semibold uppercase tracking-wider opacity-70">{k}</dt>
                <dd className={`mt-0.5 truncate font-medium ${dark ? "text-white" : "text-ink"}`}>{v}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <Link href={`/products/${p.id}/`} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider ${dark ? "bg-white text-ink" : "bg-ink text-white"}`}>
            Explore <ArrowUpRight size={14} />
          </Link>
          <Link href={`/products/${p.id}/#viewer`} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider ${dark ? "border-white/20 hover:border-neon hover:text-neon" : "border-ink/15 hover:border-ink"}`}>
            <Rotate3d size={14} /> View in 3D
          </Link>
          <a
            href={whatsappLink(`Hi SV SPORTS, I'd like to enquire about: ${p.name} (${brand?.name ?? p.brand}). Is it available?`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-flame px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white"
          >
            <MessageCircle size={14} /> Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
