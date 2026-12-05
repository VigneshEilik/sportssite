import type { Metadata } from "next";
import Link from "next/link";
import { BLOG } from "@/data/content";
import { PageHero, LightSection, CtaBand } from "@/components/ui";
import { ProductArt } from "@/components/ProductArt";
import { Stagger, StaggerItem } from "@/components/motion";

const SITE = "https://sportssite-one.vercel.app";
const TITLE = "Sports Gear Guides & Advice Blog";
const DESCRIPTION = "Practical sports gear guides, buying advice and care tips from SV SPORTS Coimbatore, from running shoes to cricket bats and football boots.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: `${TITLE} | SV SPORTS Coimbatore`,
    description: DESCRIPTION,
    url: "/blog/",
    type: "website",
    siteName: "SV SPORTS Coimbatore",
  },
  twitter: { card: "summary_large_image", title: `${TITLE} | SV SPORTS Coimbatore`, description: DESCRIPTION },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogPage() {
  const [first, ...rest] = BLOG;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": `${SITE}/blog/#blog`,
        name: "The SV Journal",
        description: DESCRIPTION,
        url: `${SITE}/blog/`,
        blogPost: BLOG.map((b) => ({
          "@type": "BlogPosting",
          headline: b.title,
          description: b.excerpt,
          datePublished: b.date,
          url: `${SITE}/blog/${b.slug}/`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog/` },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero kicker="The SV Journal" title="Blog" headline="Gear guides & advice." intro="Practical buying guides, sizing help and care tips from the SV SPORTS team — so you choose better and play longer." crumbs={[{ label: "Blog" }]} model={{ kind: "runner", color: "#f2f2f2", accent: "#C6FF35" }} accent="neon" />
      <LightSection>
        <div className="container-x">
          <p className="mb-8 max-w-3xl text-ink/60">
            Our guides cover buying advice, sizing help and care tips from the SV SPORTS team in Coimbatore. When you are ready to choose, explore our <Link href="/footwear/running-shoes/" className="underline">running shoes</Link>, <Link href="/footwear/football-boots/" className="underline">football boots</Link> and <Link href="/equipment/cricket/" className="underline">cricket equipment</Link>.
          </p>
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
