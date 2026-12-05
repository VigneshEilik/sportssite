import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionPage } from "@/components/CollectionPage";
import { ALL_COLLECTIONS, getCollection } from "@/data/collections";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_COLLECTIONS.filter((c) => c.group === "sportswear").map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCollection("sportswear", (await params).slug);
  return c ? { title: c.title, description: c.intro } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCollection("sportswear", (await params).slug);
  if (!c) notFound();
  return <CollectionPage c={c} />;
}
