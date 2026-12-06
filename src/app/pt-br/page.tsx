import type { Metadata } from "next";
import { HomeView } from "@/components/site/views";
import { getRouteMetadata } from "@/lib/metadata";

export const metadata: Metadata = getRouteMetadata("pt-br", "/");

export default function HomePtBr() {
  return <HomeView locale="pt-br" />;
}
