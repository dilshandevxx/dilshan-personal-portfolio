"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { expertise, portfolioProjects } from "@/data/content";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./SkillsGrid.module.css";

export default function SkillsGrid({ images }: { images: Record<string, string> }) {
  // Never default expand any card — starts completely collapsed
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className={styles.servicesSection}
      id="skills"
      aria-label="Technical Expertise"
    >
      <div className={styles.container}>
        {/* Title on the Top - Direct, Clean, No Dots, No Eyebrows */}
        <div className={styles.headerBlock}>
          <h2 className={styles.headline}>Technical Expertise</h2>
        </div>

        {/* Technical List Below */}
        <div className={styles.accordionList}>
          {expertise.map((item) => {
            const isOpen = openId === item.id;
            const cover = portfolioProjects.find((project) => project.slug === item.project)?.cardCover;
            return (
              <div
                key={item.id}
                className={`${styles.accordionItem} ${isOpen ? styles.accordionItemOpen : ""
                  }`}
              >
                {/* Header Button: Index + Bold Title on Left, Plus Icon on Right */}
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className={styles.itemTrigger}
                  aria-expanded={isOpen}
                >
                  <div className={styles.titleGroup}>
                    <span className={styles.cardTitle}>{item.name}</span>
                  </div>

                  <span
                    className={`${styles.plusIcon} ${isOpen ? styles.plusIconOpen : ""
                      }`}
                    aria-hidden="true"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className={styles.svgPlus}
                    >
                      <path
                        d="M8 2.5V13.5M2.5 8H13.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </button>

                {/* Animated Accordion Body — 2-Column Split, Compact & Clean, No text on image */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.3,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={styles.bodyWrapper}
                    >
                      <div className={styles.splitExpandedContainer}>
                        <div className={styles.leftContentCol}>
                          <h3 className={styles.expandedDomainTitle}>{item.name}</h3>
                          <p className={styles.expandedDescription}>{item.description}</p>
                          <div className={styles.pillTagGrid}>
                            {item.tags.map((tag) => (
                              <span key={tag} className={styles.pillTag}>{tag}</span>
                            ))}
                          </div>
                          <Link className={styles.example} href={`/projects/${item.project}`}>
                            Explore the project →
                          </Link>
                        </div>
                        {cover && (
                          <div className={styles.rightVisualCol}>
                            <div className={styles.visualCardFrame}>
                              <Image
                                src={images[`cover-${item.project}`] || cover.src}
                                alt={cover.alt}
                                fill
                                sizes="(max-width: 860px) 100vw, 460px"
                                className={styles.visualCardImage}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
