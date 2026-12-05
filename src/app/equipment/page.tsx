import type { Metadata } from "next";
import { GroupIndex } from "@/components/CollectionPage";
import { GROUP_META } from "@/data/collections";

export const metadata: Metadata = { title: GROUP_META.equipment.title, description: GROUP_META.equipment.intro };

export default function EquipmentIndex() {
  return <GroupIndex group="equipment" />;
}
