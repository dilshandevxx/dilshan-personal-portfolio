import { portfolioCategory, type PortfolioCategory } from "./projectCategories";

export interface ProjectMetric { label: string; value: string; }
export interface ProjectStackLayer { layer: string; technologies: string[]; }
export type ProjectStatus = "Existing" | "Planned";
export type ProjectCategory = PortfolioCategory | "AI Infrastructure" | "MLOps" | "Platform Engineering" | "SRE" | "Systems" | "Security" | "Distributed Systems" | "Landing" | "Others";

export interface ArchitectureStep {
  step: string;
  title: string;
  description: string;
  technologies?: string[];
}

export interface KeyFeatureItem {
  title: string;
  description: string;
  iconType?: "design" | "code" | "strategy" | "qa" | "performance" | "security" | "database" | "network";
  tag?: string;
}

export interface MediaGalleryItem {
  title: string;
  caption?: string;
  url: string;
  type?: "image" | "diagram" | "ui";
}

export interface TechnicalDocSection {
  id: string;
  title: string;
  subtitle?: string;
  content: string;
  codeSnippet?: {
    language: string;
    code: string;
    title?: string;
  };
}

export interface VideoDemonstration {
  videoUrl?: string;
  thumbnail?: string;
  title?: string;
  description?: string;
  duration?: string;
  timestamps?: { time: string; label: string }[];
}

export interface ProjectBenchmark {
  metric: string;
  value: string;
  comparison?: string;
  note?: string;
}

export interface ProjectSectionConfig {
  overview?: boolean;
  problem?: boolean;
  solution?: boolean;
  architecture?: boolean;
  gallery?: boolean;
  techStack?: boolean;
  keySkills?: boolean;
  links?: boolean;
}

export interface Project {
  additionalCategories?: PortfolioCategory[];
  cardCover?: { src: string; alt: string };
  imageAlt?: string;
  evidence?: { label: string; text: string; url: string };
  resume?: string;
  slug: string; title: string; date: string; category: ProjectCategory; tagline: string;
  description: string; longDescription: string; highlights: string[]; architecture: string;
  challenges: string; tags: string[]; stars: number; highlight?: boolean; featured?: boolean;
  githubUrl: string; demoUrl?: string; writeupUrl?: string; metrics?: string;
  metricsDetail: ProjectMetric[]; stackLayers: ProjectStackLayer[]; image?: string;
  coverImage?: string;
  aliases?: string[]; status: ProjectStatus;

  // Next-generation visual storytelling & engineering details
  overview?: string;
  problemStatement?: string;
  realWorldSignificance?: string;
  proposedSolution?: string;
  implementationApproach?: string;
  architectureSteps?: ArchitectureStep[];
  keyFeaturesList?: KeyFeatureItem[];
  gallery?: MediaGalleryItem[];
  videoDemo?: VideoDemonstration;
  technicalDocs?: TechnicalDocSection[];
  benchmarks?: ProjectBenchmark[];

  // Architecture visual & key skills learned
  architectureImage?: string;
  architectureCaption?: string;
  keySkillsLearned?: string[];

  // SEO metadata
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];

  // Visible sections toggle
  sectionConfig?: ProjectSectionConfig;
}

export const DEFAULT_PROJECT_LINK_COLOR = "#ffadd9";

// Older CMS settings saved the former sky blue as an explicit color.
export function projectLinkColor(value?: string) {
  const color = value?.trim();
  return !color || color.toLowerCase() === "#38bdf8" ? DEFAULT_PROJECT_LINK_COLOR : color;
}

export const PROJECT_THUMBNAILS: Record<string, string> = {
  "opsmind": "/images/projects/opsmind.svg",
  "production-rag-platform": "/images/projects/production-rag-platform.svg",
  "foodlence-backend": "/images/projects/foodlence-backend.svg",
  "business-idea-generator": "/images/projects/business-idea-generator.svg",
  "familycare-eldercare-system": "/images/projects/familycare-eldercare-system.svg",
  "distributed-llm-inference-platform": "/images/projects/distributed-llm-inference-platform.svg",
  "llm-api-gateway-model-router": "/images/project_cloudwatch.jpg",
  "production-mlops-platform": "/images/skill_workflow_automation.jpg",
  "distributed-feature-store": "/images/project_boltshift.jpg",
  "real-time-fraud-detection-platform": "/images/project_euphoria.jpg",
  "ai-sre-incident-copilot": "/images/project_warpspeed.jpg",
  "internal-developer-platform": "/images/project_mastermail.jpg",
  "kubernetes-policy-reliability-operator": "/images/biometric_scan.png",
  "distributed-observability-platform": "/images/skyline_twilight.jpg",
  "creative-collective": "/images/project_collective.jpg",
  "brutalist-manifesto": "/images/project_brutalist.jpg",
  "cloudwatch-telemetry": "/images/project_analytics.jpg",
  "warpspeed-protocol": "/images/project_warpspeed_desk.jpg",
  // Project Page Articles
  "partnering-henning-larsen": "/images/projects/krea_partner_henning.png",
  "moodboard-gallery-krea-2": "/images/projects/krea_moodboard_gallery.png",
  "krea-2-api": "/images/projects/krea_api_platform.png",
  "krea-2-deep-dive": "/images/projects/krea_deep_dive_horse.png",
  "introducing-krea-lora-training": "/images/projects/krea_lora_training.png",
  "moodboards-krea-2": "/images/projects/krea_moodboards_frog.png",
  "introducing-krea-2": "/images/projects/krea_introducing_collage.png",
  "generating-images-high-prompt-fidelity": "/images/projects/krea_large_fidelity.png",
  "seedance-krea-2-motion": "/images/projects/krea_seedance_motion.png",
  "annotations-krea-2-editor": "/images/projects/krea_annotations_edit.png",
  "run-agents-in-nodes": "/images/projects/krea_node_agent.png",
  "fast-powerful-editor": "/images/projects/krea_powerful_edit.png",
};

// Match only previous template images. Preserve any custom CMS uploads.
const previousCovers: Record<string, string> = {
  "production-rag-platform": "/images/project_collective.jpg",
  "foodlence-backend": "/images/project_brutalist.jpg",
  "business-idea-generator": "/images/project_analytics.jpg",
  "familycare-eldercare-system": "/images/project_warpspeed_desk.jpg",
  "distributed-llm-inference-platform": "/images/project_powersurge.jpg"
};

// Older CMS snapshots included demo articles alongside the actual project list.
// Ignore those retired examples on the public site without changing saved data.
const retiredExamples = new Set([
  "partnering-henning-larsen", "moodboard-gallery-krea-2", "krea-2-api",
  "krea-2-deep-dive", "krea-2-lora-training", "mood-boards-krea-2",
  "introducing-krea-2", "krea-2-large-fidelity", "seedance-2-on-krea",
  "annotations-krea-edit", "krea-node-agent", "powerful-krea-edit",
]);

export function mergeProjectCatalog(saved: Project[], catalog: Project[]): Project[] {
  const remaining = new Map(catalog.map((project) => [project.slug, project]));
  const result: Project[] = [];
  for (const project of saved) {
    const original = remaining.get(project.slug);
    if (!original && retiredExamples.has(project.slug)) continue;
    result.push(resolveProjectContent(project, original));
    remaining.delete(project.slug);
  }
  return [...result, ...remaining.values()];
}

// A saved copy of a starter project may still contain the old stock gallery.
export function resolveProjectContent(saved: Project, original: Project | undefined): Project {
  const category = portfolioCategory(saved.category, original?.category);
  // Some CMS snapshots still point into the portfolio's former proposal folders.
  const githubUrl = saved.githubUrl?.replace(
    /^https:\/\/github\.com\/dilshandevxx\/dilshan-personal-portfolio\/(?:blob|tree)\/main\/project-proposals\/([\w-]+)(?:\/README\.md)?\/?(?:[?#].*)?$/i,
    "https://github.com/dilshandevxx/$1",
  ) || original?.githubUrl || "";
  if (!original) return { ...saved, category, githubUrl };
  const oldCover = previousCovers[saved.slug];
  const savedImage = saved.image || saved.coverImage;
  const legacy = (oldCover && savedImage === oldCover) ||
    (original.image && (!savedImage || FALLBACK_THUMBNAILS.includes(savedImage)));
  const status = saved.status === "Planned" || saved.status === "Existing"
    ? saved.status : original.status;
  if (!legacy) return { ...saved, category, status, githubUrl };

  return {
    ...saved,
    category,
    status,
    githubUrl,
    image: original.image,
    coverImage: original.image,
    imageAlt: original.imageAlt,
    gallery: saved.gallery?.filter((item) => !FALLBACK_THUMBNAILS.includes(item.url) && item.url !== "/images/biometric_scan.png"),
    architectureImage: saved.architectureImage === "/images/project_boltshift.jpg" ? undefined : saved.architectureImage,
    overview: saved.overview?.startsWith("The repository README") ? original.longDescription : saved.overview,
    longDescription: saved.longDescription?.startsWith("The repository README") ? original.longDescription : saved.longDescription,
    highlights: saved.highlights?.length ? saved.highlights : original.highlights,
  };
}

export const FALLBACK_THUMBNAILS = [
  "/images/project_collective.jpg",
  "/images/project_brutalist.jpg",
  "/images/project_analytics.jpg",
  "/images/project_boltshift.jpg",
  "/images/project_cloudwatch.jpg",
  "/images/project_euphoria.jpg",
  "/images/project_mastermail.jpg",
  "/images/project_powersurge.jpg",
  "/images/project_warpspeed_desk.jpg",
  "/images/project_warpspeed.jpg",
  "/images/story_travel.jpg",
  "/images/skyline_twilight.jpg",
];

export function getProjectThumbnail(
  slug: string,
  image?: string,
  index: number = 0,
  coverImage?: string
): string {
  if (previousCovers[slug] && (image || coverImage) === previousCovers[slug]) return PROJECT_THUMBNAILS[slug];
  if (image && typeof image === "string" && image.trim() !== "") return image;
  if (coverImage && typeof coverImage === "string" && coverImage.trim() !== "") return coverImage;
  if (PROJECT_THUMBNAILS[slug]) return PROJECT_THUMBNAILS[slug];
  return FALLBACK_THUMBNAILS[index % FALLBACK_THUMBNAILS.length];
}

export { portfolioProjects as projectsList } from "./content";

export const archivedProjectsList: Project[] = [];

