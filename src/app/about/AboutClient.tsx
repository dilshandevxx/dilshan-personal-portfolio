"use client";

import React from "react";
import { SkyLabsNavbar } from "@/components/SkyLabsNavbar";
import AboutEditorialBio from "@/components/about/AboutEditorialBio";
import MainFooter from "@/components/MainFooter";
import styles from "./aboutPage.module.css";

export default function AboutClient() {
  return (
    <div className={styles.pageRoot}>
      <SkyLabsNavbar activeTab="about" />
      <main className={styles.mainContainer}>
        <AboutEditorialBio />
      </main>
      <MainFooter />
    </div>
  );
}
