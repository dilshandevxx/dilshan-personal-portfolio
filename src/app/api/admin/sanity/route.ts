import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { sanityConfig } from "@/sanity/client";
import { ALL_PROJECTS_QUERY, HOMEPAGE_SECTIONS_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/queries";
import { isAdmin, sameOrigin } from "../session";

const publicQueries = new Set([ALL_PROJECTS_QUERY, HOMEPAGE_SECTIONS_QUERY, SITE_SETTINGS_QUERY]);

export async function POST(req: Request) {
  const { projectId, apiVersion, dataset, token } = sanityConfig;
  if (!token) return NextResponse.json({ error: "Sanity is unavailable." }, { status: 503 });

  try {
    const { action, query, mutations } = await req.json();
    const write = action === "mutate" && Array.isArray(mutations);
    if (!write && (action !== "query" || typeof query !== "string")) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }
    if ((write || !publicQueries.has(query)) && (!sameOrigin(req) || !(await isAdmin()))) {
      return NextResponse.json({ error: "Sign in to manage your content." }, { status: 401 });
    }

    const api = `https://${projectId}.api.sanity.io/v${apiVersion}/data`;
    const url = write
      ? `${api}/mutate/${dataset}?visibility=sync`
      : `${api}/query/${dataset}?query=${encodeURIComponent(query)}`;
    const res = await fetch(url, {
      method: write ? "POST" : "GET",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: write ? JSON.stringify({ mutations }) : undefined,
      cache: "no-store",
    });
    const data = await res.json();
    if (write && res.ok && data.transactionId) {
      revalidateTag("homepage-media", { expire: 0 });
    }
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Could not reach Sanity." }, { status: 502 });
  }
}
