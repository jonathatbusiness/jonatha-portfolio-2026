import type { Metadata } from "next";
import { WorkView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("es", "/work");

export default function WorkEsPage() {
  return <WorkView locale="es" />;
}
