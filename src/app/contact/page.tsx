import type { Metadata } from "next";
import { Phone, Mail, MessageCircle, MapPin, Building2, ArrowUpRight } from "lucide-react";
import { SITE, mailLink, whatsappLink } from "@/data/site";
import { PageHero, LightSection, DarkSection } from "@/components/ui";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = { title: "Contact Us", description: `Contact SV SPORTS, Coimbatore. Phone ${SITE.phone}, email ${SITE.email}.` };

export default function ContactPage() {
  const cards = [
    { icon: Phone, title: "Call us", value: SITE.phone, href: SITE.phoneHref, cta: "Click to call" },
    { icon: MessageCircle, title: "WhatsApp", value: SITE.phone, href: whatsappLink("Hi SV SPORTS, I have an enquiry."), cta: "Start chat", ext: true },
    { icon: Mail, title: "Email", value: SITE.email, href: SITE.emailHref, cta: "Send email" },
    { icon: MapPin, title: "Location", value: SITE.address, href: SITE.mapsHref, cta: "Open in Google Maps", ext: true },
  ];
  return (
    <>
      <PageHero
        kicker="Contact SV Sports"
        title="Contact Us"
        headline="Let's get you game-ready."
        intro="Ask about availability, sizes, colours, team orders or anything sport. Call, WhatsApp or email us — or send an enquiry using the form below."
        crumbs={[{ label: "Contact" }]}
        model={{ kind: "glove", color: "#c8102e", accent: "#f5f5f5" }}
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE.phoneHref} className="btn btn-primary"><Phone size={16} /> {SITE.phone}</a>
          <a href={whatsappLink("Hi SV SPORTS, I have an enquiry.")} target="_blank" rel="noreferrer" className="btn btn-ghost"><MessageCircle size={16} /> WhatsApp</a>
        </div>
      </PageHero>

      <DarkSection className="!py-16">
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <a key={c.title} href={c.href} {...(c.ext ? { target: "_blank", rel: "noreferrer" } : {})} className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-neon">
              <c.icon className="text-neon" />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-white/50">{c.title}</p>
              <p className="mt-1 break-words text-lg font-bold text-white">{c.value}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-flame">{c.cta} <ArrowUpRight size={14} /></p>
            </a>
          ))}
        </div>
      </DarkSection>

      <LightSection>
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="kicker text-flame">Visit the store</p>
            <h2 className="display mt-3 text-5xl md:text-6xl">SV SPORTS</h2>
            <address className="mt-4 not-italic text-lg leading-relaxed text-ink/70">
              {SITE.city}, {SITE.region}<br />
              Phone: <a href={SITE.phoneHref} className="font-semibold text-ink hover:text-flame">{SITE.phone}</a><br />
              Email: <a href={SITE.emailHref} className="font-semibold text-ink hover:text-flame">{SITE.email}</a>
            </address>
            <a href={SITE.mapsHref} target="_blank" rel="noreferrer" className="group mt-8 block overflow-hidden rounded-3xl bg-ink p-8 text-white">
              <div className="relative h-48">
                <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full opacity-40" aria-hidden="true">
                  {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M0 ${i * 18} Q200 ${i * 18 + (i % 2 ? 30 : -30)} 400 ${i * 18}`} stroke="#BFC3C7" strokeWidth="0.6" fill="none" />)}
                  {Array.from({ length: 10 }).map((_, i) => <path key={`v${i}`} d={`M${i * 45} 0 L${i * 45 + 20} 200`} stroke="#BFC3C7" strokeWidth="0.6" />)}
                </svg>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <MapPin className="mx-auto text-flame" size={40} />
                  <p className="display mt-2 text-3xl">Coimbatore</p>
                  <p className="text-sm text-white/60">Tamil Nadu, India</p>
                </div>
              </div>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neon">Open location in Google Maps <ArrowUpRight size={14} /></p>
            </a>
            <div className="mt-8 rounded-3xl bg-white p-8">
              <Building2 className="text-flame" />
              <h3 className="mt-4 text-2xl font-bold">Business & team enquiries</h3>
              <p className="mt-2 text-ink/60">Schools, colleges, academies, corporates and tournament organisers — talk to us about team jerseys, tracksuits, equipment and bulk requirements.</p>
              <a href={mailLink("Business / team enquiry", "Hi SV SPORTS,\n\nOrganisation:\nRequirement:\nQuantity:\nTimeline:\n")} className="btn btn-dark mt-6"><Mail size={16} /> Email a business enquiry</a>
            </div>
          </div>
          <div className="rounded-[2rem] bg-white p-6 md:p-10">
            <p className="kicker text-flame">Enquiry form</p>
            <h2 className="display mt-3 text-4xl md:text-5xl">Tell us what you need</h2>
            <div className="mt-8"><EnquiryForm /></div>
          </div>
        </div>
      </LightSection>
    </>
  );
}
