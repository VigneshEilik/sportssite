import type { Metadata } from "next";
import Link from "next/link";
import { BLOG } from "@/data/content";
import { PageHero, LightSection, CtaBand } from "@/components/ui";
import { ProductArt } from "@/components/ProductArt";
import { Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = { title: "Blog", description: "Gear guides, buying advice and care tips from SV SPORTS." };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogPage() {
  const [first, ...rest] = BLOG;
  return (
    <>
      <PageHero kicker="The SV Journal" title="Blog" headline="Gear guides & advice." intro="Practical buying guides, sizing help and care tips from the SV SPORTS team — so you choose better and play longer." crumbs={[{ label: "Blog" }]} model={{ kind: "runner", color: "#f2f2f2", accent: "#C6FF35" }} accent="neon" />
      <LightSection>
        <div className="container-x">
          <Link href={`/blog/${first.slug}/`} className="group grid overflow-hidden rounded-[2rem] bg-white md:grid-cols-2">
            <div className="bg-studio grid aspect-[4/3] place-items-center">
              <ProductArt spec={first.model} className="h-3/4 w-3/4 transition duration-700 group-hover:scale-110" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <p className="kicker text-flame">Latest · {first.category}</p>
              <h2 className="display mt-3 text-5xl">{first.title}</h2>
              <p className="mt-4 text-ink/60">{first.excerpt}</p>
              <p className="mt-6 text-sm text-ink/40">{fmt(first.date)} · {first.readTime} read</p>
            </div>
          </Link>
          <Stagger className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((b) => (
              <StaggerItem key={b.slug}>
                <Link href={`/blog/${b.slug}/`} className="group card-lift block overflow-hidden rounded-3xl bg-white">
                  <div className="bg-studio-light grid aspect-[16/10] place-items-center">
                    <ProductArt spec={b.model} className="h-3/4 w-3/4 transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-flame">{b.category}</p>
                    <h3 className="mt-2 text-xl font-bold">{b.title}</h3>
                    <p className="mt-2 text-sm text-ink/60">{b.excerpt}</p>
                    <p className="mt-4 text-xs text-ink/40">{fmt(b.date)} · {b.readTime} read</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
