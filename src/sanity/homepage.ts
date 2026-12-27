import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sanityFetch } from "./client";
import { HOMEPAGE_SECTIONS_QUERY } from "./queries";
import type { HomepageCMSData } from "@/services/cmsDataStore";

export async function getHomepageMedia() {
  "use cache";
  cacheLife("minutes");
  cacheTag("homepage-media");
  const home = await sanityFetch<Partial<HomepageCMSData>>(HOMEPAGE_SECTIONS_QUERY);
  const images: Record<string, string> = {};
  for (const slot of home?.imageSlots ?? []) {
    if (slot.url) images[slot._key] = slot.url;
  }
  return { home, images };
}
