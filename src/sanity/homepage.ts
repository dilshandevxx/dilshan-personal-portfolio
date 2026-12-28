import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { sanityFetch } from "./client";
import { HOMEPAGE_SECTIONS_QUERY } from "./queries";
import type { HomepageCMSData } from "@/services/cmsDataStore";

// Projects without a local diagram use the admin-managed cover on first render.
export async function getProjectCovers() {
  "use cache";
  cacheLife("minutes");
  cacheTag("homepage-media");
  const covers = await sanityFetch<{ slug: string; url: string }[]>(
    '*[_type == "project" && defined(slug.current) && defined(coalesce(image, coverImage))]{"slug": slug.current, "url": coalesce(image, coverImage)}'
  );
  return Object.fromEntries((covers ?? []).map(({ slug, url }) => [slug, url]));
}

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
