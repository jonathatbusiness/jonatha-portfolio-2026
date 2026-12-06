import type { Metadata } from "next";
import { AboutView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("en", "/about");

export default function AboutPage() {
  return <AboutView locale="en" />;
}
