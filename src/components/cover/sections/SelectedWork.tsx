import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioProfile, portfolioProjects } from "@/data/content";
import styles from "./SelectedWork.module.css";

export default function SelectedWork() {
  const featured = portfolioProfile.featured.flatMap((slug) =>
    portfolioProjects.filter((project) => project.slug === slug && project.status === "Existing")
  );

  return (
    <section className={styles.section} id="projects" aria-labelledby="work-heading">
      <div className={styles.container}>
        <h2 id="work-heading">Selected Work</h2>
        <div className={styles.grid}>
          {featured.map((project) => (
            <article key={project.slug}>
              <Link href={`/projects/${project.slug}`} className={styles.card}>
                {project.image && (
                  <Image
                    src={project.image}
                    width={960}
                    height={560}
                    alt={project.imageAlt || ""}
                    className={styles.diagram}
                  />
                )}
                <h3>
                  {project.title}
                  <ArrowUpRight size={21} aria-hidden="true" />
                </h3>
                <p>{project.tagline}</p>
              </Link>
            </article>
          ))}
        </div>
        <Link className={styles.more} href="/projects">
          All projects and proposals <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
