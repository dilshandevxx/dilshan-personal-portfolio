"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { projectBanner } from "@/data/content";
import { cmsDataStore } from "@/services/cmsDataStore";
import styles from "./AboutShowcaseBanner.module.css";

export default function AboutShowcaseBanner() {
  const [banner, setBanner] = useState(projectBanner);

  useEffect(() => {
    let isMounted = true;
    cmsDataStore
      .getHomepageData()
      .then((data) => {
        if (isMounted && data.aboutBannerUrl) {
          setBanner({ src: data.aboutBannerUrl, alt: data.aboutBannerAlt ?? "" });
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className={styles.showcaseSection}>
      <div className={styles.bannerFrame}>
        <Image
          src={banner.src}
          alt={banner.alt}
          fill
          sizes="(max-width: 1422px) 90vw, 1280px"
          className={styles.bannerImage}
        />
      </div>
    </div>
  );
}
