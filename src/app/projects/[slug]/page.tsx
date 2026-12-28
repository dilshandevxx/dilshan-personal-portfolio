import React from "react";
import { notFound } from "next/navigation";
import { projectsList, Project } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { PROJECTS_DATA, convertArticleToProject } from "@/data/projectsData";
import { ProjectDetailView } from "./ProjectDetailView";
import { getProjectCovers } from "@/sanity/homepage";

// Unified project pool across both deep engineering proposals and product showcases
function getAllAvailableProjects(): Project[] {
  const existingSlugs = new Set(projectsList.map((p) => p.slug));
  const convertedArticles = PROJECTS_DATA
    .filter((a) => !existingSlugs.has(a.slug))
    .map(convertArticleToProject);
  return [...projectsList, ...convertedArticles];
}

export async function generateStaticParams() {
  const all = getAllAvailableProjects();
  return all.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getAllAvailableProjects();
  const project = all.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  const metaTitle = project.seoTitle || `${project.title} — ${siteConfig.siteName}`;
  const metaDesc = project.seoDescription || project.tagline || project.description;
  const keywords = project.seoKeywords?.length ? project.seoKeywords : project.tags;

  return {
    title: metaTitle,
    description: metaDesc,
    keywords,
    alternates: {
      canonical: `https://heydilshan.me/projects/${project.slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: `https://heydilshan.me/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDesc,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getAllAvailableProjects();
  const index = all.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const entry = all[index];
  const project = entry.image ? entry : { ...entry, image: (await getProjectCovers())[entry.slug] || "" };
  const previous = index > 0 ? all[index - 1] : null;
  const next = index < all.length - 1 ? all[index + 1] : null;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": project.status === "Planned" ? "TechArticle" : "SoftwareSourceCode",
    name: project.title,
    description: project.tagline || project.description,
    url: `https://heydilshan.me/projects/${project.slug}`,
    ...(project.status === "Existing" && { codeRepository: project.githubUrl || undefined }),
    author: {
      "@type": "Person",
      name: "Dilshan",
      url: "https://heydilshan.me",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailView
        initialProject={project}
        previous={previous}
        next={next}
        index={index}
      />
    </>
  );
}
