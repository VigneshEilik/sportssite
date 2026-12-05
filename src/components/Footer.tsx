import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { FOOTER, SITE, BRAND_DISCLAIMER } from "@/data/site";
import { Logo } from "./Logo";

const Instagram = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
const Facebook = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.5V11H7v4h3v7h4v-7h3l1-4h-4V8.8c0-.5.3-.8 1-.8Z" />
  </svg>
);
const Youtube = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M22 8.2c-.2-1.6-1-2.7-2.6-2.9C17 5 12 5 12 5s-5 0-7.4.3C3 5.5 2.2 6.6 2 8.2 1.8 9.6 1.8 12 1.8 12s0 2.4.2 3.8c.2 1.6 1 2.7 2.6 2.9C7 19 12 19 12 19s5 0 7.4-.3c1.6-.2 2.4-1.3 2.6-2.9.2-1.4.2-3.8.2-3.8s0-2.4-.2-3.8ZM10 15V9l5.2 3L10 15Z" />
  </svg>
);

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-white">
      <div className="container-x py-20">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <div>
            <p className="kicker text-neon">Visit · Call · Enquire</p>
            <h2 className="display mt-4 max-w-3xl text-5xl md:text-7xl">Step into the SV SPORTS showroom.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact/" className="btn btn-primary">Enquire now <ArrowUpRight size={16} /></Link>
            <a href={SITE.whatsappHref} target="_blank" rel="noreferrer" className="btn btn-ghost">WhatsApp</a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10 py-14 md:grid-cols-3 lg:grid-cols-6">
          {FOOTER.map((col) => (
            <div key={col.title}>
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-white/40">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-sm text-white/70 transition hover:text-neon">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1.2fr_2fr_auto] lg:items-center">
          <Logo />
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
            <li className="flex items-center gap-2"><MapPin size={16} className="text-flame" /> {SITE.city}, Tamil Nadu</li>
            <li><a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone size={16} className="text-flame" /> Phone: {SITE.phone}</a></li>
            <li><a href={SITE.emailHref} className="flex items-center gap-2 hover:text-white"><Mail size={16} className="text-flame" /> Email: {SITE.email}</a></li>
          </ul>
          <div className="flex gap-2">
            {[
              { href: SITE.instagram, label: "Instagram", icon: <Instagram /> },
              { href: SITE.facebook, label: "Facebook", icon: <Facebook /> },
              { href: SITE.youtube, label: "YouTube", icon: <Youtube /> },
            ].map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-neon hover:bg-neon hover:text-ink">
                {s.icon}
              </a>
            ))}
          </div>
        </div>
        <p className="mt-10 max-w-4xl text-xs leading-relaxed text-white/35">{BRAND_DISCLAIMER}</p>
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-white/40 md:flex-row">
          <p>© {new Date().getFullYear()} SV SPORTS, Coimbatore. All rights reserved.</p>
          <p>A product showcase website — no online sales. Contact us for availability.</p>
        </div>
      </div>
      <p aria-hidden="true" className="display pointer-events-none select-none whitespace-nowrap text-center text-[22vw] leading-[0.75] text-white/[0.03]">SV SPORTS</p>
    </footer>
  );
}
