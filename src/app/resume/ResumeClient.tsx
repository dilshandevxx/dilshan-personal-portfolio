'use client';

import React from 'react';
import Link from 'next/link';
import { portfolioProfile, portfolioProjects } from '@/data/content';
import {
  ArrowLeft,
  Printer,
  Mail,
  ExternalLink,
  Globe,
  MapPin,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { SkyLabsNavbar } from '@/components/SkyLabsNavbar';
import MainFooter from '@/components/MainFooter';
import styles from './resume.module.css';

export default function ResumeClient() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="themedPageShell">
      <SkyLabsNavbar />
      <div className={styles.cvWrapper}>
        {/* 1. TOP TOOLBAR (Hidden when printing) */}
        <div className={styles.toolbar} role="region" aria-label="Resume toolbar">
          <div className={styles.breadcrumb}>
            <Link href="/" className={styles.breadcrumbLink}>
              <ArrowLeft size={14} />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className={styles.breadcrumbCurrent}>Curriculum Vitae</span>
          </div>

          <div className={styles.toolbarActions}>
            <a
              href={"mailto:" + portfolioProfile.email}
              className={styles.emailBtn}
              title="Send Email"
            >
              <Mail size={13} />
              <span>{portfolioProfile.email}</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print or save Curriculum Vitae as PDF"
              className={styles.printBtn}
            >
              <Printer size={14} className={styles.printIcon} />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* 2. THE CV DOCUMENT */}
        <article className={styles.cvPaper} aria-label="Curriculum Vitae Document">
          <header className={styles.cvHeader}>
            <div className={styles.headerMain}>
              <h1 className={styles.candidateName}>{portfolioProfile.name}</h1>
              <p className={styles.candidateTitle}>AI Infrastructure &amp; Full-Stack Systems Engineer</p>
              <p className={styles.candidateMeta}>
                <MapPin size={13} aria-hidden="true" />
                <span>Colombo, Sri Lanka · Open to remote roles</span>
              </p>
            </div>

            <div className={styles.contactStrip}>
              <div>
                <a
                  href={"mailto:" + portfolioProfile.email}
                  className={styles.contactLink}
                  title="Email Dilshan"
                >
                  <Mail size={12} aria-hidden="true" />
                  <span>{portfolioProfile.email}</span>
                </a>
              </div>
              <div>
                <a
                  href="https://heydilshan.me"
                  className={styles.contactLink}
                  title="Personal Website"
                >
                  <Globe size={12} aria-hidden="true" />
                  <span>heydilshan.me</span>
                </a>
              </div>
              <div>
                <a
                  href="https://github.com/dilshandevxx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                  title="GitHub Profile"
                >
                  <FaGithub size={12} aria-hidden="true" />
                  <span>github.com/dilshandevxx</span>
                </a>
              </div>
              <div>
                <a
                  href="https://linkedin.com/in/heydilshan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                  title="LinkedIn Profile"
                >
                  <FaLinkedinIn size={12} aria-hidden="true" />
                  <span>linkedin.com/in/heydilshan</span>
                </a>
              </div>
            </div>
          </header>

          {/* Executive Summary */}
          <section className={styles.section} aria-labelledby="sec-summary">
            <h2 id="sec-summary" className={styles.sectionHeading}>
              Profile
            </h2>
            <p className={styles.summaryText}>
              {portfolioProfile.summary}
            </p>
          </section>

          <section className={styles.section} aria-labelledby="sec-projects">
            <h2 id="sec-projects" className={styles.sectionHeading}>Project experience</h2>
            <div className={styles.projectsList}>
              {portfolioProjects.filter((p) => p.status === 'Existing' && p.resume).map((project) => (
                <div className={styles.projectRow} key={project.slug}>
                  <div className={styles.projectHeader}>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.projectTitleLink}>
                      {project.title} <ExternalLink size={12} aria-hidden="true" />
                    </a>
                    <Link href={'/projects/' + project.slug} className={styles.projectMeta}>Project details</Link>
                  </div>
                  <p className={styles.projectDesc}>{project.resume}</p>
                  <div className={styles.techPillsRow}>
                    {project.tags.slice(0, 5).map((tag) => (
                      <span key={tag} className={styles.techPill}>{tag}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section} aria-labelledby="sec-skills">
            <h2 id="sec-skills" className={styles.sectionHeading}>
              Technical skills
            </h2>
            <div className={styles.skillsGrid}>
              <div className={styles.skillCategoryRow}>
                <span className={styles.skillCategoryName}>Languages &amp; Runtimes</span>
                <span className={styles.skillItemsText}>
                  Python, TypeScript, JavaScript (ESNext), Go (Golang), SQL (PostgreSQL / pgvector / MySQL)
                </span>
              </div>
              <div className={styles.skillCategoryRow}>
                <span className={styles.skillCategoryName}>AI Infrastructure &amp; ML</span>
                <span className={styles.skillItemsText}>
                  FastAPI, RAG Architectures, Google Gemini / OpenAI APIs, vLLM, PyTorch, spaCy, RapidFuzz, scikit-learn
                </span>
              </div>
              <div className={styles.skillCategoryRow}>
                <span className={styles.skillCategoryName}>Web &amp; UI Architecture</span>
                <span className={styles.skillItemsText}>
                  Next.js (App Router), React 19, Server Components, SSE Streaming, Tailwind CSS, WAI-ARIA, Core Web Vitals
                </span>
              </div>
              <div className={styles.skillCategoryRow}>
                <span className={styles.skillCategoryName}>Cloud, DevOps &amp; Persistence</span>
                <span className={styles.skillItemsText}>
                  Docker, Kubernetes, Redis, PostgreSQL, SQLAlchemy, Alembic, GitHub Actions, Prometheus
                </span>
              </div>
            </div>
          </section>

          {/* Education & Distinction */}
          <section className={styles.section} aria-labelledby="sec-education">
            <h2 id="sec-education" className={styles.sectionHeading}>
              Education &amp; Distinction
            </h2>

            <div className={styles.educationItem}>
              <div className={styles.institutionRow}>
                <h3 className={styles.degreeTitle}>
                  B.Sc. (Hons) in Computer Science &amp; Software Engineering
                </h3>
                <span className={styles.honorsBadge}>First Class Honors / Distinction &bull; 2018 &mdash; 2022</span>
              </div>
              <p className={styles.summaryText} style={{ fontSize: '0.9rem' }}>
                Faculty of Computing &amp; Information Technology
              </p>
              <p className={styles.courseworkText}>
                Core Focus: Distributed Computing &amp; Parallel Systems, Database Internals &amp; Indexing, Operating Systems &amp; Compiler Design, Human-Computer Interaction (HCI).
              </p>
            </div>
          </section>
        </article>
      </div>
      <MainFooter />
    </div>
  );
}
