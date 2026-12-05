import { ALL_COLLECTIONS, collectionHref } from "@/data/collections";
import { BRANDS } from "@/data/brands";
import { PRODUCTS } from "@/data/products";
import { ABOUT_PAGES, BLOG } from "@/data/content";

export type SearchItem = { title: string; href: string; type: string; text: string };

export const SEARCH_INDEX: SearchItem[] = [
  ...ALL_COLLECTIONS.map((c) => ({
    title: c.title,
    href: collectionHref(c),
    type: c.group === "sports" ? "Sport" : c.group[0].toUpperCase() + c.group.slice(1),
    text: `${c.headline} ${c.items.join(" ")}`,
  })),
  ...PRODUCTS.map((p) => ({
    title: p.name,
    href: `/products/${p.id}/`,
    type: "Product",
    text: `${p.brand} ${p.category} ${p.sport} ${p.description}`,
  })),
  ...BRANDS.map((b) => ({ title: `${b.name} Collection`, href: `/brands/${b.slug}/`, type: "Brand", text: `${b.known} ${b.categories.join(" ")}` })),
  ...ABOUT_PAGES.map((a) => ({ title: a.title, href: `/about/${a.slug}/`, type: "About", text: a.intro })),
  ...BLOG.map((b) => ({ title: b.title, href: `/blog/${b.slug}/`, type: "Blog", text: b.excerpt })),
  { title: "Contact Us", href: "/contact/", type: "Page", text: "phone email whatsapp enquiry coimbatore map" },
  { title: "Size Guide", href: "/size-guide/", type: "Page", text: "shoe size apparel bat ball chart" },
  { title: "FAQs", href: "/faq/", type: "Page", text: "questions help" },
  { title: "3D Product Gallery", href: "/gallery/3d/", type: "Page", text: "interactive 3d viewer" },
  { title: "Video Gallery", href: "/gallery/video/", type: "Page", text: "motion reels" },
  { title: "Sports Gallery", href: "/gallery/", type: "Page", text: "lookbook images" },
];

export function search(q: string, limit = 12) {
  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return SEARCH_INDEX.map((it) => {
    const t = it.title.toLowerCase();
    const body = `${t} ${it.text.toLowerCase()} ${it.type.toLowerCase()}`;
    let score = 0;
    for (const term of terms) {
      if (!body.includes(term)) return null;
      score += t.startsWith(term) ? 5 : t.includes(term) ? 3 : 1;
    }
    return { it, score };
  })
    .filter((x): x is { it: SearchItem; score: number } => !!x)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.it);
}
