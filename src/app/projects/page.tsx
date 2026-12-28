import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";
import { getHomepageMedia, getProjectCovers } from "@/sanity/homepage";

export const metadata: Metadata = {
  title: "Works & Engineering Projects — Dilshan",
  description:
    "Explore Dilshan’s software projects and read design proposals for future work in applied AI, DevOps and distributed systems.",
  alternates: {
    canonical: "https://heydilshan.me/projects",
  },
  openGraph: {
    title: "Works & Engineering Projects — Dilshan",
    description:
      "Explore software projects and read the GitHub proposals for planned work in AI, DevOps and software engineering.",
    url: "https://heydilshan.me/projects",
    type: "website",
  },
};

export default async function ProjectsPage() {
  const [{ images }, covers] = await Promise.all([getHomepageMedia(), getProjectCovers()]);
  const slots = Object.fromEntries(Object.entries(covers).map(([slug, url]) => [`cover-${slug}`, url]));
  return <ProjectsClient images={{ ...slots, ...images }} />;
}
