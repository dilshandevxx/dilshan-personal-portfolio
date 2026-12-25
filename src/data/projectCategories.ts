export const projectCategories = [
  "AI/ML",
  "DevOps",
  "Full-Stack",
  "Backend",
  "E-commerce",
  "SaaS",
  "Data Engineering",
  "IoT",
  "Logistics",
] as const;

export const projectFilters = ["All", ...projectCategories] as const;
export type ProjectFilter = (typeof projectFilters)[number];
export type PortfolioCategory = (typeof projectCategories)[number];

// Prefer the catalog category when a saved copy still uses the old editorial labels.
export function portfolioCategory(value: string, fallback?: string): PortfolioCategory {
  return projectCategories.find((category) => category === value)
    ?? projectCategories.find((category) => category === fallback)
    ?? "Full-Stack";
}

export function matchesProjectFilter(
  project: { category: string; additionalCategories?: PortfolioCategory[] },
  filter: string,
) {
  return filter === "All" || project.category === filter ||
    !!project.additionalCategories?.some((category) => category === filter);
}
