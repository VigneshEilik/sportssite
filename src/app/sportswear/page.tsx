import type { Metadata } from "next";
import { GroupIndex } from "@/components/CollectionPage";
import { GROUP_META } from "@/data/collections";

export const metadata: Metadata = { title: GROUP_META.sportswear.title, description: GROUP_META.sportswear.intro };

export default function SportswearIndex() {
  return <GroupIndex group="sportswear" />;
}
