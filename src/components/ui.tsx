import Link from "next/link";
import { ArrowRight, ChevronRight, Phone, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import type { ModelSpec } from "@/data/types";
import { SITE } from "@/data/site";
import { Reveal, SplitHeading } from "./motion";
import FloatingModel from "./three/FloatingModel";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark = true }: { items: Crumb[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1 text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-white/50" : "text-ink/50"}`}>
        <li><Link href="/" className="hover:text-flame">Home</Link></li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-1">
            <ChevronRight size={12} />
            {c.href ? <Link href={c.href} className="hover:text-flame">{c.label}</Link> : <span className={dark ? "text-white" : "text-ink"}>{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const accentClass = { orange: "text-flame", neon: "text-neon", silver: "text-silver" } as const;

/** Dark immersive page hero with an interactive 3D model. */
export function PageHero({
  kicker,
  title,
  headline,
  intro,
  crumbs,
  model,
  accent = "orange",
  children,
}: {
  kicker: string;
  title: string;
  headline?: string;
  intro: string;
  crumbs: Crumb[];
  model?: ModelSpec;
  accent?: "orange" | "neon" | "silver";
  children?: ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink pb-16 pt-32 md:pb-24 md:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(255,91,36,0.16),transparent_55%),radial-gradient(ellipse_at_10%_100%,rgba(198,255,53,0.08),transparent_50%)]" />
      <p aria-hidden="true" className="display text-outline pointer-events-none absolute -right-6 bottom-0 select-none whitespace-nowrap text-[18vw] leading-none opacity-60">
        {title}
      </p>
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
        <div>
          <Breadcrumbs items={crumbs} />
          <p className={`kicker mt-8 ${accentClass[accent]}`}>{kicker}</p>
          <SplitHeading as="h1" text={title} className="display mt-4 text-6xl text-white md:text-8xl" />
          {headline && <p className="display mt-3 text-2xl text-white/40 md:text-4xl">{headline}</p>}
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{intro}</p>
          </Reveal>
          {children && <Reveal delay={0.3}><div className="mt-8">{children}</div></Reveal>}
        </div>
        {model && (
          <div className="relative">
            <div className="absolute inset-[12%] rounded-full bg-flame/10 blur-3xl" />
            <FloatingModel spec={model} className="h-[340px] md:h-[460px]" eager />
            <p className="text-center text-[11px] uppercase tracking-[0.25em] text-white/40">Drag to rotate · Real-time 3D</p>
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, text, dark = false, action }: { kicker: string; title: string; text?: string; dark?: boolean; action?: { label: string; href: string } }) {
  return (
    <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-3xl">
        <p className={`kicker ${dark ? "text-neon" : "text-flame"}`}>{kicker}</p>
        <SplitHeading text={title} className={`display mt-3 text-5xl md:text-7xl ${dark ? "text-white" : "text-ink"}`} />
        {text && <p className={`mt-4 max-w-2xl text-lg ${dark ? "text-white/60" : "text-ink/60"}`}>{text}</p>}
      </div>
      {action && (
        <Link href={action.href} className={`btn shrink-0 ${dark ? "btn-ghost" : "btn-outline-dark"}`}>
          {action.label} <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className="marquee">
        {row.map((t, i) => (
          <span key={i} className="display flex items-center gap-8 px-4 text-4xl md:text-6xl">
            {t}
            <span className="inline-block h-3 w-3 rotate-45 bg-current opacity-60" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function CtaBand({ title = "Found something you like?", text = "Call, WhatsApp or email SV SPORTS to check availability, sizes and colours." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-flame py-20 text-white">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-neon/40 blur-3xl" />
      <div className="container-x relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div>
          <h2 className="display text-5xl md:text-7xl">{title}</h2>
          <p className="mt-3 max-w-xl text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={SITE.phoneHref} className="btn btn-dark"><Phone size={16} /> {SITE.phone}</a>
          <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn bg-white text-ink"><MessageCircle size={16} /> WhatsApp</a>
          <Link href="/contact/" className="btn border border-white/50">Enquiry form</Link>
        </div>
      </div>
    </section>
  );
}

export function LightSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`bg-paper py-20 text-ink md:py-28 ${className}`}>{children}</section>;
}

export function DarkSection({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`relative bg-ink py-20 text-white md:py-28 ${className}`}>{children}</section>;
}
