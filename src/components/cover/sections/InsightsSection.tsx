import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { portfolioProfile, siteConfig } from "@/data/content";
import styles from "./InsightsSection.module.css";

export default function InsightsSection() {
  return (
    <section className={styles.section} id="articles" aria-labelledby="writing-heading">
      <div className={styles.container}>
        <h2 id="writing-heading">Writing</h2>
        <div className={styles.posts}>
          {portfolioProfile.writing.map((slug) => {
            const post = siteConfig.blogPosts.find((entry) => entry.slug === slug);
            return post && (
              <Link key={slug} className={styles.post} href={`/blog/${post.slug}`}>
                <h3>{post.title}</h3>
                <span>{post.readingTime}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            );
          })}
          <Link className={styles.more} href="/blog">
            All articles <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
