import type { Metadata } from "next";
import { HomeView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("en", "/");

export default function Home() {
  return <HomeView locale="en" />;
}
