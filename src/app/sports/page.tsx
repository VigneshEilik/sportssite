import type { Metadata } from "next";
import { GroupIndex } from "@/components/CollectionPage";
import { GROUP_META } from "@/data/collections";

export const metadata: Metadata = { title: GROUP_META.sports.title, description: GROUP_META.sports.intro };

export default function SportsIndex() {
  return <GroupIndex group="sports" />;
}
