"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { SkyLabsNavbar } from "@/components/SkyLabsNavbar";
import MainFooter from "@/components/MainFooter";
import { ProjectCard } from "@/components/ProjectCard";
import { Rss } from "lucide-react";
import styles from "./projectsPage.module.css";
import { cmsDataStore, ProjectCardLayoutConfig } from "@/services/cmsDataStore";
import { projectsList, mergeProjectCatalog, type Project } from "@/data/projects";
import { matchesProjectFilter, projectFilters, type ProjectFilter } from "@/data/projectCategories";

export default function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>("All");
  const [projects, setProjects] = useState<Project[]>(projectsList);
  const [cardConfig, setCardConfig] = useState<Partial<ProjectCardLayoutConfig>>({
    titleLines: 2,
    descriptionLines: 3,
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

  const filteredProjects = projects.filter((project) =>
    matchesProjectFilter(project, selectedCategory)
  );
  const sections = [
    {
      id: "current",
      title: "Current projects",
      projects: filteredProjects.filter((project) => project.status === "Existing"),
    },
    {
      id: "roadmap",
      title: "Future projects",
      projects: filteredProjects.filter((project) => project.status === "Planned"),
    },
  ];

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
              <Rss size={16} aria-hidden="true" />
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

        {filteredProjects.length === 0 && (
          <div className={styles.emptyState}>
            <p className={styles.emptyTitle} role="status">
              No projects in {selectedCategory} yet.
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

        {sections.map((section) => section.projects.length > 0 && (
          <section
            key={section.id}
            id={section.id}
            className={styles.gridSection}
            aria-labelledby={`${section.id}-heading`}
          >
            <h2 id={`${section.id}-heading`} className={styles.sectionTitle}>
              {section.title}
            </h2>
            <motion.div layout className={styles.projectsGrid}>
              <AnimatePresence initial={false}>
                {section.projects.map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                    priority={section.id === "current" && index < 3}
                    config={cardConfig}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        ))}
      </main>

      <MainFooter />
    </div>
  );
}
