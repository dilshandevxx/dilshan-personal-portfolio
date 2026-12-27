import { NextResponse } from "next/server";
import sharp from "sharp";
import { sanityConfig } from "@/sanity/client";
import { isAdmin, sameOrigin } from "../session";

async function upload(file: File) {
  const { projectId, apiVersion, dataset, token } = sanityConfig;
  const video = ["video/mp4", "video/webm", "video/quicktime"].includes(file.type);
  const name = file.name.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, "-").slice(0, 80) || "media";
  const format = video ? (file.type === "video/quicktime" ? "mov" : file.type.split("/")[1]) : "webp";
  const filename = `${name}.${format}`;
  const contentType = video ? file.type : "image/webp";
  const body = video ? file : new Blob([
    new Uint8Array(await sharp(await file.arrayBuffer(), { limitInputPixels: 50000000 })
      .rotate().resize({ width: 2560, withoutEnlargement: true }).webp({ quality: 88 }).toBuffer()),
  ], { type: contentType });
  const library = video ? "files" : "images";
  const url = `https://${projectId}.api.sanity.io/v${apiVersion}/assets/${library}/${dataset}?filename=${filename}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": contentType },
    body,
  });
  if (!res.ok) throw new Error("Sanity upload failed.");
  const { document } = await res.json();
  return {
    name: name.replace(/[-_]+/g, " "),
    url: document.url,
    type: video ? "video" : "image",
    format: format.toUpperCase(),
    width: document.metadata?.dimensions?.width,
    height: document.metadata?.dimensions?.height,
    size: Math.ceil(document.size / 1024) + " KB",
  };
}

export async function POST(req: Request) {
  if (!sameOrigin(req) || !(await isAdmin())) {
    return NextResponse.json({ error: "Sign in to upload files." }, { status: 401 });
  }
  if (!sanityConfig.token) return NextResponse.json({ error: "Sanity is unavailable." }, { status: 503 });
  try {
    const data = await req.formData();
    const files = [...data.getAll("file"), ...data.getAll("files")]
      .filter((item): item is File => item instanceof File && item.size > 0);
    if (!files.length) return NextResponse.json({ error: "Choose a file." }, { status: 400 });
    const assets = await Promise.all(files.map(upload));
    return NextResponse.json({ success: true, assets, asset: assets[0], count: assets.length });
  } catch {
    return NextResponse.json({ error: "Upload failed. Check the file type and size." }, { status: 422 });
  }
}
