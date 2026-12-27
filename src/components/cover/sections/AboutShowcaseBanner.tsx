import Image from "next/image";
import { projectBanner } from "@/data/content";
import styles from "./AboutShowcaseBanner.module.css";

export default function AboutShowcaseBanner({ src, alt }: { src?: string; alt?: string }) {
  return (
    <div className={styles.showcaseSection}>
      <div className={styles.bannerFrame}>
        <Image
          src={src || projectBanner.src}
          alt={alt ?? projectBanner.alt}
          fill
          sizes="(max-width: 1422px) 90vw, 1280px"
          className={styles.bannerImage}
        />
      </div>
    </div>
  );
}
