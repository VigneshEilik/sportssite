"use client";

import { useState } from "react";
import { MessageCircle, Mail, Info } from "lucide-react";
import { whatsappLink, mailLink } from "@/data/site";

const CATEGORIES = [
  "Cricket", "Football", "Running & Athletics", "Gym & Fitness", "Basketball", "Badminton", "Tennis", "Volleyball",
  "Footwear", "Sportswear / Jerseys", "Team / Bulk order", "Sports Bags & Accessories", "Other",
];

/**
 * Frontend-only enquiry form: it builds a pre-filled WhatsApp message or email.
 * Nothing is stored or sent to a server.
 */
export function EnquiryForm() {
  const [f, setF] = useState({ name: "", phone: "", email: "", category: "", message: "" });
  const [err, setErr] = useState<string | null>(null);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const body = () =>
    `Hi SV SPORTS,\n\nName: ${f.name}\nPhone: ${f.phone}${f.email ? `\nEmail: ${f.email}` : ""}\nCategory: ${f.category}\n\n${f.message}`;

  const valid = () => {
    if (!f.name.trim()) return "Please enter your name.";
    if (!/^[0-9+\-\s]{10,15}$/.test(f.phone.trim())) return "Please enter a valid phone number.";
    if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) return "Please enter a valid email address.";
    if (!f.category) return "Please choose a product category.";
    if (!f.message.trim()) return "Please tell us what you're looking for.";
    return null;
  };

  const send = (via: "whatsapp" | "email") => {
    const e = valid();
    setErr(e);
    if (e) return;
    const url = via === "whatsapp" ? whatsappLink(body()) : mailLink(`Enquiry: ${f.category} — ${f.name}`, body());
    if (via === "whatsapp") window.open(url, "_blank", "noopener");
    else window.location.href = url;
  };

  const input = "mt-2 w-full rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-ink outline-none transition focus:border-flame focus:ring-2 focus:ring-flame/20";
  const label = "text-xs font-bold uppercase tracking-[0.18em] text-ink/60";

  return (
    <form onSubmit={(e) => { e.preventDefault(); send("whatsapp"); }} noValidate className="grid gap-5 sm:grid-cols-2">
      <label className={label}>Name *<input className={input} value={f.name} onChange={set("name")} autoComplete="name" required /></label>
      <label className={label}>Phone number *<input className={input} value={f.phone} onChange={set("phone")} type="tel" autoComplete="tel" inputMode="tel" required /></label>
      <label className={label}>Email<input className={input} value={f.email} onChange={set("email")} type="email" autoComplete="email" /></label>
      <label className={label}>
        Product category *
        <select className={input} value={f.category} onChange={set("category")} required>
          <option value="">Choose a category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Message *
        <textarea className={`${input} min-h-36`} value={f.message} onChange={set("message")} placeholder="e.g. English willow bat, short handle — what options do you have?" required />
      </label>
      {err && <p role="alert" className="text-sm font-semibold text-flame sm:col-span-2">{err}</p>}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn btn-primary"><MessageCircle size={16} /> Send via WhatsApp</button>
        <button type="button" onClick={() => send("email")} className="btn btn-dark"><Mail size={16} /> Send via Email</button>
      </div>
      <p className="flex items-start gap-2 text-xs text-ink/50 sm:col-span-2">
        <Info size={14} className="mt-0.5 shrink-0" />
        This form doesn&apos;t store your details. It opens WhatsApp or your email app with your message pre-filled, and you send it to SV SPORTS yourself.
      </p>
    </form>
  );
}
