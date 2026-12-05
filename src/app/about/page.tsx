import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_MAIN, ABOUT_PAGES } from "@/data/content";
import { SITE } from "@/data/site";
import { PageHero, LightSection, DarkSection, SectionHeading, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ProductArt } from "@/components/ProductArt";

export const metadata: Metadata = { title: "About SV Sports", description: ABOUT_MAIN.intro };

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker={`SV SPORTS · ${SITE.city}`}
        title="About SV Sports"
        headline={ABOUT_MAIN.headline}
        intro={ABOUT_MAIN.intro}
        crumbs={[{ label: "About" }]}
        model={{ kind: "football", color: "#f4f4f4", accent: "#111" }}
      />
      <DarkSection>
        <div className="container-x grid gap-6 md:grid-cols-3">
          {ABOUT_MAIN.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-white/10 p-8">
                <p className="display text-7xl text-flame">{p.title}</p>
                <p className="mt-4 text-white/65">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </DarkSection>
      <LightSection>
        <div className="container-x">
          <SectionHeading kicker="Get to know us" title="The SV Sports story" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {ABOUT_PAGES.map((a) => (
              <Link key={a.slug} href={`/about/${a.slug}/`} className="group card-lift flex flex-col rounded-3xl bg-white p-6">
                <div className="bg-studio-light mb-5 grid aspect-square place-items-center rounded-2xl">
                  <ProductArt spec={a.model} className="h-3/4 w-3/4 transition duration-500 group-hover:scale-110" />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/40">{a.kicker}</p>
                <h3 className="display mt-1 text-3xl">{a.title}</h3>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-flame">Read <ArrowUpRight size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </LightSection>
      <CtaBand title="Visit us in Coimbatore" />
    </>
  );
}
