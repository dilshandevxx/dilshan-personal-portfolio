import Image from "next/image";
import Link from "next/link";
import * as motion from "framer-motion/client";
import { portfolioProfile, siteConfig } from "@/data/content";
import styles from "./InsightsSection.module.css";

export default function InsightsSection({ images }: { images: Record<string, string> }) {
  return (
    <section className={styles.insightsSection} id="articles" aria-labelledby="writing-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="writing-heading" className={styles.title}>Articles.</h2>
          <Link href="/blog" className={styles.seeAllLink}>
            See all articles <span className={styles.arrowIcon} aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={styles.grid}>
          {portfolioProfile.writing.map(({ slug, image }, index) => {
            const post = siteConfig.blogPosts.find((entry) => entry.slug === slug);
            if (!post) return null;

            return (
              <motion.article
                key={slug}
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
              >
                <Link href={`/blog/${slug}`} className={styles.cardLink}>
                  <div className={styles.imageFrame}>
                    <Image
                      src={images[`article-${slug}`] || image}
                      alt=""
                      fill
                      sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 380px"
                      className={styles.cardImage}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{post.title}</h3>
                    <div className={styles.cardMeta}>
                      <span>{post.tags[0]}</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
