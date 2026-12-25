export const projectCategories = [
  "Company",
  "Product",
  "Open Source",
  "Research",
  "Release Notes",
  "Articles",
  "Use Cases",
  "Customer Stories",
] as const;

export const projectFilters = ["All", ...projectCategories] as const;
export type ProjectFilter = (typeof projectFilters)[number];
export type PortfolioCategory = (typeof projectCategories)[number];

// Older CMS records used technology domains as categories.
export function portfolioCategory(value: string, fallback?: string): PortfolioCategory {
  return projectCategories.find((category) => category === value)
    ?? projectCategories.find((category) => category === fallback)
    ?? "Product";
}
