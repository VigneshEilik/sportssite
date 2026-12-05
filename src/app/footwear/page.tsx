import type { Metadata } from "next";
import { GroupIndex } from "@/components/CollectionPage";
import { GROUP_META } from "@/data/collections";

export const metadata: Metadata = { title: GROUP_META.footwear.title, description: GROUP_META.footwear.intro };

export default function FootwearIndex() {
  return <GroupIndex group="footwear" />;
}
