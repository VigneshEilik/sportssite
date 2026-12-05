import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ABOUT_PAGES } from "@/data/content";
import { PageHero, LightSection, DarkSection, CtaBand } from "@/components/ui";
import { Reveal } from "@/components/motion";

export const dynamicParams = false;

const SITE = "https://sportssite-one.vercel.app";
const BRAND = "SV SPORTS Coimbatore";

// Builds a 120-155 character description from the page's own intro (and headline when the intro is short).
function buildDescription(intro: string, headline?: string) {
  let text = (intro || "").replace(/\s+/g, " ").trim();
  if (text.length < 120 && headline) {
    text = `${text}${/[.!?]$/.test(text) ? "" : "."} ${headline}`.trim();
  }
  if (text.length <= 155) return text;
  const cut = text.slice(0, 154);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\s-]+$/, "") + "…";
}

export function generateStaticParams() {
  return ABOUT_PAGES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = ABOUT_PAGES.find((x) => x.slug === slug);
  if (!a) return {};
  const description = buildDescription(a.intro, a.headline);
  const path = `/about/${a.slug}/`;
  return {
    title: a.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${a.title} | ${BRAND}`,
      description,
      url: path,
      type: "website",
      siteName: "SV SPORTS",
    },
    twitter: {
      card: "summary_large_image",
      title: `${a.title} | ${BRAND}`,
      description,
    },
  };
}

export default async function AboutSub({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const a = ABOUT_PAGES.find((x) => x.slug === slug);
  if (!a) notFound();
  const pageUrl = `${SITE}/about/${a.slug}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${a.title} | ${BRAND}`,
        description: buildDescription(a.intro, a.headline),
        inLanguage: "en",
        isPartOf: { "@type": "WebSite", name: "SV SPORTS", url: `${SITE}/` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "About", item: `${SITE}/about/` },
          { "@type": "ListItem", position: 3, name: a.title, item: pageUrl },
        ],
      },
    ],
  };
  const sectionTitles = a.sections.map((s) => s.title);
  const sectionList =
    sectionTitles.length > 1
      ? `${sectionTitles.slice(0, -1).join(", ")} and ${sectionTitles[sectionTitles.length - 1]}`
      : sectionTitles.join("");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero kicker={a.kicker} title={a.title} headline={a.headline} intro={a.intro} crumbs={[{ label: "About", href: "/about/" }, { label: a.title }]} model={a.model} />
      {a.stats && (
        <DarkSection className="!py-14">
          <div className="container-x grid grid-cols-2 gap-6 md:grid-cols-4">
            {a.stats.map((s) => (
              <div key={s.label}>
                <p className="display text-6xl text-neon md:text-7xl">{s.value}</p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-widest text-white/50">{s.label}</p>
              </div>
            ))}
          </div>
        </DarkSection>
      )}
      <LightSection>
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="kicker text-flame">{a.kicker}</p>
            <h2 className="display mt-3 text-5xl">{a.headline}</h2>
            {sectionList && (
              <p className="mt-4 leading-relaxed text-ink/65">
                This page from SV SPORTS in Coimbatore covers {sectionList}.
              </p>
            )}
          </div>
          <div className="space-y-5">
            {a.sections.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="flex gap-6 rounded-3xl bg-white p-8">
                  <span className="display text-5xl text-ink/10">0{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-bold">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-ink/65">{s.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <p className="leading-relaxed text-ink/65">
              Ready to see what we stock? Browse our <Link href="/products/" className="underline">sports products</Link> or <Link href="/contact/" className="underline">contact the SV SPORTS team</Link>.
            </p>
          </div>
        </div>
        <div className="container-x mt-16 flex flex-wrap gap-2">
          {ABOUT_PAGES.filter((x) => x.slug !== a.slug).map((x) => (
            <Link key={x.slug} href={`/about/${x.slug}/`} className="btn btn-outline-dark">{x.title}</Link>
          ))}
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
