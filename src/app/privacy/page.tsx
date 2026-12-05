import type { Metadata } from "next";
import { SITE } from "@/data/site";
import { Breadcrumbs, LightSection } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy policy for the SV SPORTS showcase website." };

export default function PrivacyPage() {
  return (
    <>
      <section className="bg-ink pb-14 pt-32">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
          <h1 className="display mt-6 text-6xl text-white md:text-8xl">Privacy Policy</h1>
          <p className="mt-4 text-white/50">Last updated: December 2026</p>
        </div>
      </section>
      <LightSection>
        <article className="container-x prose-sv max-w-3xl">
          <p>This website is a product showcase for SV SPORTS, Coimbatore. It is designed to collect as little information as possible.</p>
          <h2>No accounts, no online orders</h2>
          <p>There is no login, registration, shopping cart or payment on this website. We do not run a database of visitors or customers through this site.</p>
          <h2>Enquiry form</h2>
          <p>The enquiry form does not send or store your details on any server. When you press &quot;Send via WhatsApp&quot; or &quot;Send via Email&quot;, your browser opens WhatsApp or your email app with the message pre-filled. The message reaches us only if you choose to send it. Messages you send are handled by WhatsApp or your email provider under their own privacy policies.</p>
          <h2>How we use enquiries</h2>
          <p>When you contact us, we use your name, phone number, email and message only to reply to your enquiry. We do not sell your information.</p>
          <h2>Cookies and third parties</h2>
          <p>This site does not set advertising cookies. Fonts are bundled with the site. Links to Google Maps, WhatsApp, Instagram, Facebook and YouTube take you to those services, which have their own policies.</p>
          <h2>Contact</h2>
          <p>For privacy questions, contact SV SPORTS at {SITE.phone} or {SITE.email}.</p>
        </article>
      </LightSection>
    </>
  );
}
