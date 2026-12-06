import type { Metadata } from "next";
import { AboutView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("pt-br", "/about");

export default function AboutPtBrPage() {
  return <AboutView locale="pt-br" />;
}
