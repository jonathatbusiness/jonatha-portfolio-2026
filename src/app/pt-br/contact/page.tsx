import type { Metadata } from "next";
import { ContactView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("pt-br", "/contact");

export default function ContactPtBrPage() {
  return <ContactView locale="pt-br" />;
}
