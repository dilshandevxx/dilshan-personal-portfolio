import { ImageResponse } from "next/og";
import { projectsList } from "@/data/projects";
import { PROJECTS_DATA, convertArticleToProject } from "@/data/projectsData";

export const alt = "Project Case Study — heydilshan.me";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const existingSlugs = new Set(projectsList.map((p) => p.slug));
  const all = [
    ...projectsList,
    ...PROJECTS_DATA.filter((a) => !existingSlugs.has(a.slug)).map(convertArticleToProject),
  ];
  const project = all.find((p) => p.slug === slug);

  const title = project?.title || "Engineering Case Study";
  const tagline = project?.tagline || project?.description || "Distributed Systems & AI Infrastructure";
  const category = project?.category || "Engineering";
  const tags = (project?.tags || []).slice(0, 5);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#111111",
          color: "#ffffff",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          borderTop: "8px solid #ff8bd2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              backgroundColor: "#ff8bd2",
              color: "#000000",
              padding: "8px 20px",
              fontSize: 20,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            {category}
          </div>
          <div style={{ fontSize: 22, color: "#9da4ae", fontWeight: 600 }}>
            heydilshan.me/projects
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "1000px" }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#9da4ae",
              lineHeight: 1.4,
            }}
          >
            {tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
          }}
        >
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                border: "1px solid rgba(255,255,255,0.2)",
                padding: "6px 14px",
                fontSize: 18,
                color: "#d4d4d8",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
