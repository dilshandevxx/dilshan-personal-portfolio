import { NextResponse } from "next/server";
import { isAdmin, sameOrigin } from "../session";
import fs from "fs/promises";
import path from "path";
import { projectsList, Project, getProjectThumbnail } from "@/data/projects";

// Keep the rest of the typed content file and project helpers intact on local saves.
const startMarker = "// BEGIN portfolio projects";
const endMarker = "// END portfolio projects";

export async function GET() {
  const resolved = projectsList.map((p, idx) => {
    const thumb = getProjectThumbnail(p.slug, p.image, idx, p.coverImage);
    return {
      ...p,
      image: thumb,
      coverImage: thumb,
    };
  });
  return NextResponse.json({ success: true, projects: resolved });
}

export async function POST(request: Request) {
  if (!sameOrigin(request) || !(await isAdmin())) {
    return NextResponse.json({ error: "Sign in to edit projects." }, { status: 401 });
  }
  try {
    const body = await request.json();
    const { action, project, slug, projects } = body;

    let updatedList: Project[] = projectsList.map((entry) => ({ ...entry }));

    if (action === "bulk_update" && Array.isArray(projects)) {
      updatedList = projects;
    } else if (action === "save" && project) {
      const existingIndex = updatedList.findIndex((p) => p.slug === project.slug);
      const img = (project.image || project.coverImage || "").trim();
      const normalized = {
        ...project,
        image: img || (existingIndex >= 0 ? updatedList[existingIndex].image : ""),
        coverImage: img || (existingIndex >= 0 ? updatedList[existingIndex].coverImage : ""),
      };
      if (existingIndex >= 0) {
        updatedList[existingIndex] = { ...updatedList[existingIndex], ...normalized };
      } else {
        // Prepend new project
        updatedList.unshift(normalized);
      }
    } else if (action === "toggle_status" && slug) {
      const target = updatedList.find((p) => p.slug === slug);
      if (target) {
        target.status = target.status === "Existing" ? "Planned" : "Existing";
      }
    } else if (action === "delete" && slug) {
      updatedList = updatedList.filter((p) => p.slug !== slug);
    } else {
      return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
    }

    const tsContent = "export const portfolioProjects: Project[] = " + JSON.stringify(updatedList, null, 2) + ";";
    const filePath = path.join(process.cwd(), "src/data/content.ts");

    let savedLocally = false;
    try {
      const original = await fs.readFile(filePath, "utf8");
      const start = original.indexOf(startMarker);
      const end = original.indexOf(endMarker);
      if (start < 0 || end <= start) throw new Error("Project block not found");
      const updated = original.slice(0, start + startMarker.length) + "\n" + tsContent + "\n" + original.slice(end);
      await fs.writeFile(filePath, updated, "utf8");
      savedLocally = true;
    } catch {
      savedLocally = false;
    }

    return NextResponse.json({
      success: true,
      savedLocally,
      message: savedLocally ? "Changes saved directly to src/data/content.ts" : "Local file unchanged",
      projects: updatedList,
      tsContent,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error instanceof Error ? error.message : "Failed to save project" }, { status: 500 });
  }
}
