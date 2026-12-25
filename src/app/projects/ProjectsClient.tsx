"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SkyLabsNavbar } from "@/components/SkyLabsNavbar";
import MainFooter from "@/components/MainFooter";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowUpRight, Rss } from "lucide-react";
import styles from "./projectsPage.module.css";
import { cmsDataStore, ProjectCardLayoutConfig } from "@/services/cmsDataStore";
import { projectsList, mergeProjectCatalog, type Project } from "@/data/projects";
import { projectFilters, type ProjectFilter } from "@/data/projectCategories";
import { portfolioProfile, siteConfig } from "@/data/content";

const articles = siteConfig.blogPosts.filter((post) =>
  portfolioProfile.writing.some((slug) => slug === post.slug)
);

export default function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>("All");
  const [projects, setProjects] = useState<Project[]>(projectsList);
  const [cardConfig, setCardConfig] = useState<Partial<ProjectCardLayoutConfig>>({
    titleLines: 2,
    descriptionLines: 2,
    techStackLines: 2,
    showCategory: true,
    showDate: true,
    showArticleLink: true,
    showDemoLink: true,
    showSourceLink: true,
    showStackButton: true,
    actionLinksColor: "#38bdf8",
  });

  useEffect(() => {
    async function loadCMSData() {
      try {
        const [cmsProjects, settings] = await Promise.all([
          cmsDataStore.getProjects(),
          cmsDataStore.getGlobalSettings(),
        ]);

        if (settings?.projectCardConfig) {
          setCardConfig(settings.projectCardConfig);
        }

        if (cmsProjects && cmsProjects.length > 0) {
          setProjects(mergeProjectCatalog(cmsProjects, projectsList));
        }
      } catch {}
    }
    loadCMSData();

    const handleCMSUpdate = () => {
      loadCMSData();
    };
    window.addEventListener("cms_projects_updated", handleCMSUpdate);
    window.addEventListener("cms_card_config_updated", handleCMSUpdate);
    window.addEventListener("cms_settings_updated", handleCMSUpdate);
    window.addEventListener("storage", handleCMSUpdate);
    return () => {
      window.removeEventListener("cms_projects_updated", handleCMSUpdate);
      window.removeEventListener("cms_card_config_updated", handleCMSUpdate);
      window.removeEventListener("cms_settings_updated", handleCMSUpdate);
      window.removeEventListener("storage", handleCMSUpdate);
    };
  }, []);

  const filteredProjects = projects.filter(
    (project) => selectedCategory === "All" || project.category === selectedCategory
  );
  const showArticles = articles.length > 0 && (selectedCategory === "All" || selectedCategory === "Articles");
  const work = filteredProjects.filter((project) => project.status !== "Planned");
  const plans = filteredProjects.filter((project) => project.status === "Planned");

  return (
    <div className={styles.pageRoot}>
      <SkyLabsNavbar activeTab="projects" />

      <main className={styles.mainContainer}>
        <header className={styles.headerBlock}>
          <div className={styles.titleRow}>
            <h1 className={styles.pageTitle}>Projects</h1>
            <Link
              href="/feed.xml"
              className={styles.rssWrap}
              title="RSS Feed"
              aria-label="Subscribe to RSS Feed"
            >
              <Rss size={16} className={styles.rssIcon} />
            </Link>
          </div>

          <nav className={styles.filterNav} aria-label="Project categories">
            {projectFilters.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ""}`}
                >
                  <span>{cat}</span>
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterActiveLine"
                      className={styles.filterTabIndicator}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </header>

        {filteredProjects.length === 0 && !showArticles && (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle} role="status">
              No {selectedCategory.toLowerCase()} published yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={styles.resetBtn}
            >
              View all projects
            </button>
          </div>
        )}

        {work.length > 0 && (
          <section className={styles.gridSection} aria-label="Existing projects">
            <motion.div layout className={styles.projectsGrid}>
              <AnimatePresence mode="popLayout">
                {work.map((project, idx) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={idx}
                    config={cardConfig}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        )}

        {plans.length > 0 && (
          <section className={styles.roadmap} id="roadmap" aria-labelledby="roadmap-heading">
            <h2 id="roadmap-heading">Planned projects</h2>
            <p className={styles.roadmapIntro}>
              {selectedCategory === "Company" ? "Proposals for internal business operations." : "These are design proposals."} Each README describes the problem, proposed stack
              and tests for a future implementation.
            </p>
            <ul className={styles.planList}>
              {plans.map((project) => (
                <li key={project.slug} className={styles.planRow}>
                  <h3>
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p>{project.description}</p>
                  {project.githubUrl && (
                    <a
                      className={styles.planLink}
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Read the ${project.title} proposal on GitHub`}
                    >
                      GitHub README <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        {showArticles && (
          <section className={styles.roadmap} aria-labelledby="articles-heading">
            <h2 id="articles-heading">Articles</h2>
            <ul className={styles.planList}>
              {articles.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className={styles.articleLink}>
                    <span>{post.title}</span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <MainFooter />
    </div>
  );
}
