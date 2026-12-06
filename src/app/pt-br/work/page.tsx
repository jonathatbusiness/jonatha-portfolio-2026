import type { Metadata } from "next";
import { WorkView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("pt-br", "/work");

export default function WorkPtBrPage() {
  return <WorkView locale="pt-br" />;
}
