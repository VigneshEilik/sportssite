import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_MAIN, ABOUT_PAGES } from "@/data/content";
import { SITE } from "@/data/site";
import { PageHero, LightSection, DarkSection, SectionHeading, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { ProductArt } from "@/components/ProductArt";

const ABOUT_TITLE = "About SV Sports: Our Story & Mission";
const ABOUT_DESCRIPTION =
  "Learn about SV SPORTS in Coimbatore: our story, vision, mission and community, plus the sports footwear, sportswear and equipment we stock.";

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: "/about/" },
  openGraph: {
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    url: "/about/",
    type: "website",
    siteName: "SV SPORTS",
  },
  twitter: {
    card: "summary",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": "https://sportssite-one.vercel.app/about/#webpage",
      url: "https://sportssite-one.vercel.app/about/",
      name: ABOUT_TITLE,
      description: ABOUT_DESCRIPTION,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sportssite-one.vercel.app/" },
        { "@type": "ListItem", position: 2, name: "About", item: "https://sportssite-one.vercel.app/about/" },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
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
          <p className="mb-4 max-w-2xl text-ink/65">
            SV SPORTS is based in {SITE.city}. To get to know us better, read <Link href="/about/story/" className="font-semibold text-flame">our story</Link>, <Link href="/about/vision/" className="font-semibold text-flame">our vision</Link> and <Link href="/about/mission/" className="font-semibold text-flame">our mission</Link>.
          </p>
          <p className="mb-8 max-w-2xl text-ink/65">
            Each page below explains a different side of SV SPORTS, from what we stand for to the sports community around us.
          </p>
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
