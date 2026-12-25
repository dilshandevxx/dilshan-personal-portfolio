import { NextResponse } from "next/server";
import { postsData } from "@/data/notes";
import { siteConfig } from "@/data/content";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const siteUrl = "https://heydilshan.me";

  const noteItems = postsData.map((post) => {
    const parsed = new Date(`${post.date}, ${post.year}`);
    const pubDate = Number.isNaN(parsed.getTime())
      ? new Date().toUTCString()
      : parsed.toUTCString();
    return {
      title: post.title,
      link: `${siteUrl}/blog/${post.slug}`,
      description: post.description,
      pubDate,
      guid: `${siteUrl}/blog/${post.slug}`,
    };
  });

  const essayItems = siteConfig.blogPosts.map((post) => {
    const parsed = new Date(post.publishedAt);
    const pubDate = Number.isNaN(parsed.getTime())
      ? new Date().toUTCString()
      : parsed.toUTCString();
    return {
      title: post.title,
      link: `${siteUrl}/blog/${post.slug}`,
      description: post.summary,
      pubDate,
      guid: `${siteUrl}/blog/${post.slug}`,
    };
  });

  const allItems = [...essayItems, ...noteItems];

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dilshan — AI Infrastructure &amp; Distributed Systems</title>
    <link>${siteUrl}</link>
    <description>Technical essays, engineering architecture notes, and open-source systems by Dilshan.</description>
    <language>en-us</language>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    ${allItems
      .map(
        (item) => `<item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.guid)}</guid>
      <pubDate>${item.pubDate}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`
      )
      .join("\n    ")}
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
