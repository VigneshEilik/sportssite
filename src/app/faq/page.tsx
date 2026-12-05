import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/content";
import { PageHero, LightSection, CtaBand } from "@/components/ui";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Answers to common questions about SV SPORTS." };

export default function FaqPage() {
  return (
    <>
      <PageHero kicker="Help Centre" title="FAQs" headline="Questions, answered." intro="Everything you need to know about this showcase, enquiries, sizes and visiting SV SPORTS in Coimbatore." crumbs={[{ label: "FAQs" }]} model={{ kind: "tennisBall", color: "#d7f23a", accent: "#ffffff" }} accent="neon" />
      <LightSection>
        <div className="container-x max-w-4xl">
          <div className="space-y-3">
            {FAQS.map((f, i) => (
              <details key={i} className="group rounded-3xl bg-white p-6 open:shadow-sm" {...(i === 0 ? { open: true } : {})}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold">
                  {f.q}
                  <Plus className="shrink-0 transition group-open:rotate-45 group-open:text-flame" />
                </summary>
                <p className="mt-4 leading-relaxed text-ink/65">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-ink/60">Still have a question? <Link href="/contact/" className="font-semibold text-flame underline">Contact us</Link>.</p>
        </div>
      </LightSection>
      <CtaBand />
    </>
  );
}
