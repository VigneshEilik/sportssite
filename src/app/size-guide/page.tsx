import type { Metadata } from "next";
import { SIZE_GUIDES } from "@/data/content";
import { PageHero, LightSection, CtaBand } from "@/components/ui";

export const metadata: Metadata = { title: "Size Guide", description: "Footwear, apparel, cricket bat and ball size guides from SV SPORTS." };

export default function SizeGuidePage() {
  return (
    <>
      <PageHero kicker="Fit Matters" title="Size Guide" headline="Find your fit." intro="General size charts for footwear, apparel, cricket bats and balls. Sizes vary by brand and model — visit the store for an in-person fitting." crumbs={[{ label: "Size Guide" }]} model={{ kind: "runner", color: "#1f5fbf", accent: "#C6FF35" }} accent="neon" />
      <LightSection>
        <div className="container-x grid gap-8 lg:grid-cols-2">
          {Object.values(SIZE_GUIDES).map((g) => (
            <div key={g.title} className="overflow-hidden rounded-3xl bg-white">
              <h2 className="display bg-ink px-6 py-5 text-3xl text-white">{g.title}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-ink/10">
                      {g.head.map((h) => <th key={h} scope="col" className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-ink/50">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {g.rows.map((r, i) => (
                      <tr key={i} className="border-b border-ink/5 last:border-0 hover:bg-paper">
                        {r.map((c, j) => <td key={j} className={`px-6 py-3.5 ${j === 0 ? "font-bold" : "text-ink/70"}`}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
        <div className="container-x mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Measure your foot", "Stand on paper, mark heel and longest toe, and measure the distance in cm. Compare with the foot-length column."],
            ["Measure your chest", "Measure around the fullest part of your chest, under the arms, keeping the tape level."],
            ["Between sizes?", "Size up for training and casual wear; size down for compression and fitted match wear."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-ink/10 p-6">
              <h3 className="font-bold">{t}</h3>
              <p className="mt-2 text-sm text-ink/60">{d}</p>
            </div>
          ))}
        </div>
      </LightSection>
      <CtaBand title="Want a proper fitting?" text="Visit SV SPORTS in Coimbatore and our team will help you find the right size." />
    </>
  );
}
