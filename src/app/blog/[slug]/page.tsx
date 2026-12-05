import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BLOG } from "@/data/content";
import { Breadcrumbs, LightSection, CtaBand } from "@/components/ui";
import FloatingModel from "@/components/three/FloatingModel";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = BLOG.find((x) => x.slug === slug);
  return b ? { title: b.title, description: b.excerpt } : {};
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const b = BLOG.find((x) => x.slug === slug);
  if (!b) notFound();
  const more = BLOG.filter((x) => x.slug !== b.slug).slice(0, 3);
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-10 pt-32">
        <div className="container-x grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Breadcrumbs items={[{ label: "Blog", href: "/blog/" }, { label: b.category }]} />
            <p className="kicker mt-8 text-neon">{b.category} · {b.readTime} read</p>
            <h1 className="display mt-4 text-5xl text-white md:text-7xl">{b.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-white/65">{b.excerpt}</p>
            <p className="mt-4 text-sm text-white/40">Published {new Date(b.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · SV SPORTS Team</p>
          </div>
          <FloatingModel spec={b.model} className="h-[320px] md:h-[400px]" eager />
        </div>
      </section>
      <LightSection>
        <article className="container-x prose-sv max-w-3xl">
          {b.body.map((s, i) => (
            <div key={i}>
              {s.heading && <h2>{s.heading}</h2>}
              <p className={i === 0 ? "!text-xl !text-ink" : ""}>{s.text}</p>
            </div>
          ))}
          <Link href="/blog/" className="mt-10 inline-flex items-center gap-2 font-semibold text-flame"><ArrowLeft size={16} /> All articles</Link>
        </article>
        <div className="container-x mt-16 grid gap-4 md:grid-cols-3">
          {more.map((m) => (
            <Link key={m.slug} href={`/blog/${m.slug}/`} className="rounded-3xl bg-white p-6 transition hover:bg-ink hover:text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-flame">{m.category}</p>
              <p className="mt-2 text-lg font-bold">{m.title}</p>
            </Link>
          ))}
        </div>
      </LightSection>
      <CtaBand title="Need advice?" text="Ask our team — call, WhatsApp or visit the store in Coimbatore." />
    </>
  );
}
