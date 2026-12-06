import type { Metadata } from "next";
import { ContactView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("en", "/contact");

export default function ContactPage() {
  return <ContactView locale="en" />;
}
