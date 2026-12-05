import Link from "next/link";
import { ArrowUpRight, Lightbulb, MessageCircle } from "lucide-react";
import type { Collection, Group } from "@/data/types";
import { ALL_COLLECTIONS, GROUP_META, collectionHref } from "@/data/collections";
import { productsForCollection } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { PageHero, SectionHeading, CtaBand, LightSection, DarkSection } from "./ui";
import { ProductBrowser } from "./ProductBrowser";
import { ProductArt } from "./ProductArt";
import { Reveal, Stagger, StaggerItem } from "./motion";
import ProductViewer from "./three/ProductViewer";

export function CollectionTile({ c, dark = false, index }: { c: Collection; dark?: boolean; index?: number }) {
  return (
    <Link
      href={collectionHref(c)}
      className={`group card-lift relative flex h-full flex-col overflow-hidden rounded-3xl p-6 ${dark ? "bg-coal text-white ring-1 ring-white/10 hover:ring-neon/50" : "bg-white text-ink"}`}
    >
      <div className="flex items-start justify-between">
        <span className={`text-xs font-bold tracking-[0.2em] ${dark ? "text-white/40" : "text-ink/40"}`}>{index !== undefined ? String(index + 1).padStart(2, "0") : c.kicker}</span>
        <ArrowUpRight className="transition group-hover:rotate-45 group-hover:text-flame" size={20} />
      </div>
      <div className="relative mx-auto my-4 aspect-square w-full max-w-[220px]">
        <div className="absolute inset-[15%] rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-60" style={{ background: c.model.accent && !["#111", "#ffffff"].includes(c.model.accent) ? c.model.accent : "#FF5B24" }} />
        <ProductArt spec={c.model} className="relative h-full w-full transition duration-700 group-hover:-rotate-6 group-hover:scale-110" />
      </div>
      <h3 className="display mt-auto text-3xl">{c.title}</h3>
      <p className={`mt-2 line-clamp-2 text-sm ${dark ? "text-white/55" : "text-ink/55"}`}>{c.headline} {c.items.slice(0, 3).join(" · ")}</p>
    </Link>
  );
}

export function GroupIndex({ group, children }: { group: Group; children?: React.ReactNode }) {
  const meta = GROUP_META[group];
  const items = ALL_COLLECTIONS.filter((c) => c.group === group);
  const heroModel = items[0].model;
  return (
    <>
      <PageHero kicker={meta.kicker} title={meta.title} headline={meta.headline} intro={meta.intro} crumbs={[{ label: meta.title }]} model={heroModel} />
      <LightSection>
        <div className="container-x">
          <SectionHeading kicker={`${items.length} collections`} title={`Explore ${meta.title.toLowerCase()}`} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((c, i) => (
              <StaggerItem key={c.slug}>
                <CollectionTile c={c} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </LightSection>
      {children}
      <CtaBand />
    </>
  );
}

export function CollectionPage({ c }: { c: Collection }) {
  const meta = GROUP_META[c.group];
  const products = productsForCollection(c);
  const siblings = ALL_COLLECTIONS.filter((x) => x.group === c.group && x.slug !== c.slug).slice(0, 4);
  return (
    <>
      <PageHero
        kicker={c.kicker}
        title={c.title}
        headline={c.headline}
        intro={c.intro}
        crumbs={[{ label: meta.title, href: meta.base }, { label: c.title }]}
        model={c.model}
        accent={c.accent}
      >
        <div className="flex flex-wrap gap-3">
          <a href="#range" className="btn btn-primary">Explore the range</a>
          <a href={whatsappLink(`Hi SV SPORTS, I'm looking for ${c.title.toLowerCase()} products. Can you help?`)} target="_blank" rel="noreferrer" className="btn btn-ghost">
            <MessageCircle size={16} /> Enquire
          </a>
        </div>
      </PageHero>

      {/* what's in the range */}
      <section className="border-y border-white/10 bg-coal py-8">
        <div className="container-x no-scrollbar flex gap-3 overflow-x-auto">
          {c.items.map((it) => (
            <span key={it} className="whitespace-nowrap rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/80">{it}</span>
          ))}
        </div>
      </section>

      <DarkSection>
        <div className="container-x grid gap-6 md:grid-cols-3">
          {c.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-8">
                <span className="display text-6xl text-white/10">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold text-white">{h.title}</h3>
                <p className="mt-3 text-white/60">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </DarkSection>

      <LightSection>
        <div id="range" className="container-x scroll-mt-28">
          <SectionHeading kicker={`${c.title} range`} title={products.length ? "Featured in this collection" : "What we stock"} text={products.length ? "Explore highlighted products, view them in 3D and send an enquiry in one tap." : "Ask us about any of these categories — we'll share what's in stock."} />
          {products.length ? (
            <ProductBrowser products={products} />
          ) : null}
          <div className={`${products.length ? "mt-16" : ""}`}>
            {products.length > 0 && <p className="kicker mb-5 text-ink/50">Also ask us about</p>}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {c.items.map((it) => (
                <a
                  key={it}
                  href={whatsappLink(`Hi SV SPORTS, do you have ${it.toLowerCase()} (${c.title})? Please share options.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl bg-white px-5 py-4 font-semibold transition hover:bg-ink hover:text-white"
                >
                  {it}
                  <span className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-flame">Enquire <ArrowUpRight size={14} /></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </LightSection>

      <DarkSection className="overflow-hidden">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <ProductViewer spec={c.model} className="h-[440px] md:h-[520px]" label={c.title} wheelZoom={false} />
          <div>
            <p className="kicker text-neon">360° studio</p>
            <h2 className="display mt-3 text-5xl text-white md:text-6xl">Inspect every angle.</h2>
            <p className="mt-4 text-white/60">Rotate, zoom and switch views on this real-time 3D representation of the {c.title.toLowerCase()} category. Actual products, colours and branding vary — visit the store to see them in person.</p>
            <div className="mt-8 flex gap-4 rounded-3xl border border-neon/30 bg-neon/5 p-6">
              <Lightbulb className="shrink-0 text-neon" />
              <div>
                <p className="font-bold text-white">SV Pro Tip</p>
                <p className="mt-1 text-white/70">{c.tip}</p>
              </div>
            </div>
          </div>
        </div>
      </DarkSection>

      <LightSection>
        <div className="container-x">
          <SectionHeading kicker="Keep exploring" title={`More ${meta.title.toLowerCase()}`} action={{ label: `All ${meta.title.toLowerCase()}`, href: meta.base }} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((s) => <CollectionTile key={s.slug} c={s} />)}
          </div>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
