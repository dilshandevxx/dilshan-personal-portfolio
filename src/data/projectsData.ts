import { Project, ProjectCategory, projectsList } from "./projects";

export interface ProjectArticle {
  id: string;
  slug: string;
  category: ProjectCategory | string;
  tags?: string[];
  techStack?: string[];
  title: string;
  description: string;
  date: string;
  image: string;
  githubUrl?: string;
  demoUrl?: string;
  articleUrl?: string;
}

/**
 * Derive clean showcase cards directly from Dilshan's verified repositories
 * and documented architecture proposals in `projectsList`.
 */
export const PROJECTS_DATA: ProjectArticle[] = projectsList.map((project, index) => ({
  id: project.slug,
  slug: project.slug,
  category: project.category,
  tags: project.tags,
  techStack: project.tags,
  title: project.title,
  description: project.tagline || project.description,
  date: project.date === "Existing" ? "Open Source" : project.date,
  image: project.image || project.coverImage || `/images/project_collective.jpg`,
  githubUrl: project.githubUrl,
  demoUrl: project.demoUrl,
  articleUrl: `/projects/${project.slug}`,
}));

/**
 * Converts a ProjectArticle into a full, typed Project object without inventing
 * synthetic metrics or unverified external links.
 */
export function convertArticleToProject(article: ProjectArticle): Project {
  const match = projectsList.find((p) => p.slug === article.slug);
  if (match) {
    return {
      ...match,
      writeupUrl: match.writeupUrl || `/projects/${match.slug}`,
      githubUrl: article.githubUrl ?? match.githubUrl,
      demoUrl: article.demoUrl ?? match.demoUrl,
    };
  }

  const stack = article.techStack || article.tags || ["TypeScript", "Python"];
  const category = (article.category as ProjectCategory) || "Systems";

  return {
    slug: article.slug,
    title: article.title,
    category,
    date: article.date,
    tagline: article.description,
    description: article.description,
    longDescription: article.description,
    highlights: stack.map((item) => `Built with ${item}`),
    architecture: stack.join(" → "),
    challenges: "Production reliability, deterministic latency, and clean system boundaries.",
    tags: stack,
    stars: 0,
    status: "Existing",
    featured: true,
    highlight: true,
    githubUrl: article.githubUrl || "",
    demoUrl: article.demoUrl,
    writeupUrl: article.articleUrl || `/projects/${article.slug}`,
    metricsDetail: [],
    stackLayers: [
      {
        layer: "Core Stack",
        technologies: stack,
      },
    ],
    image: article.image,
    coverImage: article.image,
  };
}
