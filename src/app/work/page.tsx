import type { Metadata } from "next";
import { WorkView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("en", "/work");

export default function WorkPage() {
  return <WorkView locale="en" />;
}
