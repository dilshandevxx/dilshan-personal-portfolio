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
import { matchesProjectFilter, projectCategories } from "@/data/projectCategories";

const filters = ["All", "Current", "Planned", ...projectCategories] as const;
type Filter = (typeof filters)[number];

export default function ProjectsClient() {
  const [selectedFilter, setSelectedFilter] = useState<Filter>("All");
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

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === "Current") return project.status === "Existing";
    if (selectedFilter === "Planned") return project.status === "Planned";
    return matchesProjectFilter(project, selectedFilter);
  });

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

          <nav className={styles.filterNav} aria-label="Project filters">
            {filters.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedFilter(filter)}
                  className={`${styles.filterTab} ${isActive ? styles.filterTabActive : ""}`}
                >
                  <span>{filter}</span>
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
              No projects match this filter yet.
            </p>
            <button
              type="button"
              onClick={() => setSelectedFilter("All")}
              className={styles.resetBtn}
            >
              View all projects
            </button>
          </div>
        )}

        <motion.div layout className={styles.projectsGrid}>
          <AnimatePresence initial={false}>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                priority={index < 4}
                config={cardConfig}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </main>

      <MainFooter />
    </div>
  );
}
