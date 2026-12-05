import type { Metadata } from "next";
import { SITE, BRAND_DISCLAIMER } from "@/data/site";
import { Breadcrumbs, LightSection } from "@/components/ui";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms of use for the SV SPORTS showcase website." };

export default function TermsPage() {
  return (
    <>
      <section className="bg-ink pb-14 pt-32">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
          <h1 className="display mt-6 text-6xl text-white md:text-8xl">Terms & Conditions</h1>
          <p className="mt-4 text-white/50">Last updated: December 2026</p>
        </div>
      </section>
      <LightSection>
        <article className="container-x prose-sv max-w-3xl">
          <h2>About this website</h2>
          <p>This website showcases products and categories available at SV SPORTS, {SITE.address}. It is for information only. No products are sold, and no orders or payments are accepted through this website.</p>
          <h2>Product information</h2>
          <p>Product descriptions and specifications are general and may differ from the exact models in stock. 3D models and card images are stylised illustrations of product types, not photographs or exact replicas. Prices are not listed; availability, pricing, sizes and colours must be confirmed with the store.</p>
          <h2>Trademarks</h2>
          <p>{BRAND_DISCLAIMER}</p>
          <h2>Purchases</h2>
          <p>Any purchase happens directly with SV SPORTS in store or as agreed with our team, under the store&apos;s policies at that time, including exchanges and warranties.</p>
          <h2>External links</h2>
          <p>Links to third-party services (WhatsApp, Google Maps, social media) are provided for convenience. We are not responsible for their content or policies.</p>
          <h2>Contact</h2>
          <p>Questions about these terms: {SITE.phone} · {SITE.email}</p>
        </article>
      </LightSection>
    </>
  );
}
