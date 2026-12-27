import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import * as motion from "framer-motion/client";
import { portfolioProfile, portfolioProjects } from "@/data/content";
import type { FeaturedProjectItem } from "@/services/cmsDataStore";
import styles from "./SelectedWork.module.css";

interface SelectedWorkProps {
  featured?: FeaturedProjectItem[];
  images: Record<string, string>;
}

export default function SelectedWork({ featured, images }: SelectedWorkProps) {
  const fallback = portfolioProfile.featured.map(({ slug }, i) => ({
    slug, displayOrder: i + 1, isVisible: true,
  }));
  const cards: FeaturedProjectItem[] = (featured ?? fallback)
    .filter((item) => item.isVisible !== false)
    .sort((a, b) => a.displayOrder - b.displayOrder);
  return (
    <section className={styles.projectsSection} id="projects" aria-labelledby="projects-heading">
      <div className={styles.container}>
        <h2 className={styles.title} id="projects-heading">Projects</h2>

        <div className={styles.editorialStaggerContainer}>
          {cards.map(({ slug, customImage, customImageAlt, customTagline, customVideoUrl }, index) => {
            const project = portfolioProjects.find((item) => item.slug === slug);
            if (!project) return null;
            const src = customImage || images[`cover-${slug}`] || project.cardCover?.src || project.image;
            if (!src) return null;
            const alt = customImage ? customImageAlt : project.cardCover?.alt;

            return (
              <motion.article
                key={slug}
                className={styles.projectCard}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.65, delay: (index % 2) * 0.12 }}
              >
                <Link
                  href={`/projects/${slug}`}
                  className={styles.cardLink}
                  aria-labelledby={`showcase-${slug}`}
                >
                  <div className={styles.imageCanvas}>
                    {customVideoUrl ? (
                      <video src={customVideoUrl} poster={src} className={styles.image}
                        autoPlay muted loop playsInline aria-hidden="true" />
                    ) : (
                      <Image
                        src={src}
                        alt={alt || ""}
                        fill
                        sizes="(max-width: 820px) 100vw, (max-width: 1500px) 42vw, 630px"
                        className={styles.image}
                      />
                    )}
                  </div>
                  <div className={styles.caption}>
                    <h3 id={`showcase-${slug}`} className={styles.cardTitle}>
                      {project.title}
                      <ArrowUpRight size={21} aria-hidden="true" />
                    </h3>
                    <p className={styles.description}>{customTagline || project.description}</p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>

        <div className={styles.ctaWrapper}>
          <Link href="/projects" className={styles.talkButton}>
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
