import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from "lucide-react";
import HeroScene from "@/components/three/HeroScene";
import ScrollStory from "@/components/three/ScrollStory";
import { HorizontalGallery } from "@/components/home/HorizontalGallery";
import { Showcase } from "@/components/home/Showcase";
import { Marquee, SectionHeading, CtaBand } from "@/components/ui";
import { Reveal, SplitHeading, Stagger, StaggerItem, Parallax } from "@/components/motion";
import { ProductArt } from "@/components/ProductArt";
import { SPORTS, collectionHref } from "@/data/collections";
import { PRODUCTS, getProduct } from "@/data/products";
import { BRANDS } from "@/data/brands";
import { BLOG } from "@/data/content";
import { SITE } from "@/data/site";

const HOME_SPORTS = ["football", "cricket", "running", "badminton", "basketball", "gym-fitness", "tennis", "boxing"];
const SHOWCASE_IDS = [
  "adidas-thermo-bonded-match-football",
  "sg-english-willow-cricket-bat",
  "nike-cushioned-road-running-shoe",
  "yonex-isometric-badminton-racket",
  "vector-x-leather-boxing-training-gloves",
  "cosco-hex-rubber-dumbbell",
  "ss-sublimated-t20-cricket-jersey",
  "nivia-composite-indoor-basketball",
  "dsc-cricket-batting-helmet",
  "yonex-graphite-tennis-racket",
];

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 9);
  const showcase = SHOWCASE_IDS.map((id) => getProduct(id)).filter((p): p is NonNullable<typeof p> => !!p);
  const sports = HOME_SPORTS.map((s) => SPORTS.find((x) => x.slug === s)!);

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="grain relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,91,36,0.22),transparent_55%),radial-gradient(ellipse_at_85%_15%,rgba(198,255,53,0.10),transparent_40%)]" />
        <p aria-hidden="true" className="display text-outline pointer-events-none absolute inset-x-0 top-[18%] select-none text-center text-[24vw] leading-none">SV SPORTS</p>
        <HeroScene />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
        <div className="container-x pointer-events-none relative flex h-full flex-col justify-end pb-24 md:pb-20">
          <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="kicker flex items-center gap-2 text-neon"><MapPin size={14} /> SV SPORTS · Coimbatore</p>
              <SplitHeading as="h1" text="Where passion meets performance" className="display mt-4 max-w-5xl text-[13vw] text-white md:text-[5.4vw]" delay={0.3} />
            </div>
            <Reveal delay={0.9} className="pointer-events-auto">
              <p className="max-w-md text-lg text-white/75">Discover the world of sports. Explore performance. Experience SV SPORTS.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/sports/" className="btn btn-primary">Explore sports <ArrowRight size={16} /></Link>
                <Link href="/products/" className="btn btn-ghost">Discover products</Link>
              </div>
            </Reveal>
          </div>
        </div>
        <a href="#sports" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-bold uppercase tracking-[0.3em] text-white/50 md:flex">
          Scroll <ChevronDown size={16} className="animate-bounce" />
        </a>
        <p className="absolute bottom-6 right-6 hidden text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 lg:block">Drag the scene · Move your mouse</p>
      </section>

      <div className="bg-neon py-5 text-ink">
        <Marquee items={["Football", "Cricket", "Running", "Badminton", "Basketball", "Tennis", "Gym & Fitness", "Boxing", "Kabaddi", "Hockey"]} />
      </div>

      {/* ---------------- SPORTS ---------------- */}
      <section id="sports" className="relative bg-ink py-24 md:py-32">
        <div className="container-x">
          <SectionHeading dark kicker="20 sports · one destination" title="Choose your game" text="Field, court, track, ring or pool — every sport has its own collection at SV SPORTS." action={{ label: "All sports", href: "/sports/" }} />
          <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {sports.map((s, i) => (
              <StaggerItem key={s.slug} className={i === 0 || i === 5 ? "lg:col-span-2 lg:row-span-2" : ""}>
                <Link href={collectionHref(s)} className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl bg-coal p-6 ring-1 ring-white/10 transition hover:ring-flame/60">
                  <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 70% 40%, rgba(255,91,36,0.25), transparent 60%)" }} />
                  <div className="relative flex justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-white/40">{String(i + 1).padStart(2, "0")}</span>
                    <ArrowUpRight className="text-white/50 transition group-hover:rotate-45 group-hover:text-flame" />
                  </div>
                  <ProductArt spec={s.model} className={`relative mx-auto transition duration-700 group-hover:-rotate-12 group-hover:scale-110 ${i === 0 || i === 5 ? "h-56 w-56 md:h-80 md:w-80" : "h-32 w-32"}`} />
                  <div className="relative">
                    <h3 className={`display text-white ${i === 0 || i === 5 ? "text-5xl md:text-7xl" : "text-3xl"}`}>{s.title}</h3>
                    <p className="mt-1 text-sm text-white/50">{s.kicker}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---------------- SCROLL STORY ---------------- */}
      <ScrollStory />

      {/* ---------------- HORIZONTAL GALLERY ---------------- */}
      <HorizontalGallery products={featured} />

      {/* ---------------- 3D SHOWCASE ---------------- */}
      <section className="relative overflow-hidden bg-ink py-24 md:py-32">
        <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-flame/10 blur-3xl" />
        <div className="container-x relative">
          <SectionHeading dark kicker="Interactive 3D studio" title="Hold it. Spin it. Explore it." text="Pick a product, then drag to rotate 360°, zoom in and switch camera angles — rendered live in your browser." action={{ label: "Open 3D gallery", href: "/gallery/3d/" }} />
          <Showcase products={showcase} />
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section className="bg-paper py-24 text-ink md:py-32">
        <div className="container-x">
          <SectionHeading kicker="Collections" title="Built for every athlete" />
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { t: "Footwear", d: "Running, football, cricket, court & training shoes.", href: "/footwear/", spec: { kind: "runner" as const, color: "#111", accent: "#FF5B24" }, bg: "bg-ink text-white" },
              { t: "Sportswear", d: "Jerseys, tracksuits, compression & training wear.", href: "/sportswear/", spec: { kind: "jersey" as const, color: "#FF5B24", accent: "#ffffff" }, bg: "bg-white" },
              { t: "Equipment", d: "Cricket, football & fitness gear, bags and accessories.", href: "/equipment/", spec: { kind: "cricketBat" as const, accent: "#C6FF35" }, bg: "bg-neon" },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 0.1}>
                <Link href={c.href} className={`group relative flex h-[520px] flex-col justify-between overflow-hidden rounded-[2rem] p-8 ${c.bg}`}>
                  <div>
                    <h3 className="display text-6xl md:text-7xl">{c.t}</h3>
                    <p className="mt-3 max-w-xs opacity-70">{c.d}</p>
                  </div>
                  <Parallax speed={0.3} className="absolute -bottom-6 -right-10 h-80 w-80">
                    <ProductArt spec={c.spec} className="h-full w-full transition duration-700 group-hover:-rotate-12 group-hover:scale-110" />
                  </Parallax>
                  <span className="relative inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-widest">Explore <ArrowUpRight size={16} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BRANDS ---------------- */}
      <section className="overflow-hidden bg-ink py-24 md:py-32">
        <div className="container-x">
          <SectionHeading dark kicker="Brands we showcase" title="Global names. Local store." action={{ label: "All brands", href: "/brands/" }} />
        </div>
        <Marquee className="text-white/90" items={BRANDS.slice(0, 9).map((b) => b.name)} />
        <Marquee className="mt-4 text-outline [&_.marquee]:[animation-direction:reverse]" items={BRANDS.slice(9).map((b) => b.name)} />
        <div className="container-x mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {BRANDS.slice(0, 12).map((b) => (
            <Link key={b.slug} href={`/brands/${b.slug}/`} className="group rounded-2xl border border-white/10 p-5 transition hover:border-neon hover:bg-neon hover:text-ink">
              <p className="display text-2xl">{b.name}</p>
              <p className="mt-1 text-xs text-white/50 group-hover:text-ink/70">{b.known}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- WHY ---------------- */}
      <section className="relative overflow-hidden bg-paper py-24 text-ink md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <p className="kicker text-flame">Why SV SPORTS</p>
            <SplitHeading text="A showroom built by players, for players." className="display mt-3 text-5xl md:text-7xl" />
            <p className="mt-6 max-w-lg text-lg text-ink/60">Expert fitting, honest advice and a range that spans more than twenty sports. Explore online, then visit us in {SITE.city} to try it all.</p>
            <Link href="/about/why-sv-sports/" className="btn btn-dark mt-8">Why choose us <ArrowRight size={16} /></Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["20+", "Sports covered"],
              ["17", "Brands showcased"],
              ["360°", "3D product views"],
              ["1-tap", "WhatsApp enquiries"],
            ].map(([v, l], i) => (
              <Reveal key={l} delay={i * 0.08}>
                <div className="rounded-3xl bg-white p-8">
                  <p className="display text-6xl md:text-7xl">{v}</p>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-ink/50">{l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- BLOG ---------------- */}
      <section className="bg-ink py-24 md:py-32">
        <div className="container-x">
          <SectionHeading dark kicker="The SV Journal" title="Gear guides" action={{ label: "Read the blog", href: "/blog/" }} />
          <div className="grid gap-5 md:grid-cols-3">
            {BLOG.slice(0, 3).map((b) => (
              <Link key={b.slug} href={`/blog/${b.slug}/`} className="group card-lift overflow-hidden rounded-3xl bg-coal ring-1 ring-white/10">
                <div className="bg-studio aspect-[16/10]">
                  <ProductArt spec={b.model} className="h-full w-full p-10 transition duration-700 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-neon">{b.category} · {b.readTime}</p>
                  <h3 className="mt-2 text-xl font-bold text-white">{b.title}</h3>
                  <p className="mt-2 text-sm text-white/55">{b.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to gear up?" />
    </>
  );
}
