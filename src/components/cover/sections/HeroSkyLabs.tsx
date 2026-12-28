"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IoPaw } from "react-icons/io5";
import { BrandWordmark } from "@/components/BrandWordmark";
import { useTheme } from "@/components/ThemeContext";
import { cmsDataStore } from "@/services/cmsDataStore";
import { portfolioProfile } from "@/data/content";
import styles from "./HeroSkyLabs.module.css";

interface HeroMedia {
  videoUrl?: string;
  desktopVideoUrl?: string;
  poster?: string;
}

export default function HeroSkyLabs({ videoUrl, desktopVideoUrl, poster }: HeroMedia) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [activeSection, setActiveSection] = useState<string>("");
  const [ctaText, setCtaText] = useState("Say Hello");
  const [ctaUrl, setCtaUrl] = useState("mailto:" + portfolioProfile.email);
  const { theme, toggleTheme } = useTheme();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bannerScale = useTransform(scrollYProgress, [0, 1], [1, 1.03]);
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  useEffect(() => {
    async function loadSettings() {
      try {
        const settings = await cmsDataStore.getGlobalSettings();
        const text = settings?.ctaButtonText;
        const url = settings?.ctaButtonUrl;

        if (text && !text.includes("70K") && !text.toLowerCase().includes("reader")) {
          setCtaText(text);
        } else {
          setCtaText("Say Hello");
        }

        if (
          url &&
          url !== "/#contact" &&
          !url.includes("dilshan.devxx@gmail.com") &&
          !url.includes("hello@dilshan.dev")
        ) {
          setCtaUrl(url);
        } else {
          setCtaUrl("mailto:" + portfolioProfile.email);
        }
      } catch {}
    }
    loadSettings();

    const handleUpdate = () => {
      loadSettings();
    };
    window.addEventListener("cms_settings_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("cms_settings_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (currentScrollY < 0) return;

      if (currentScrollY <= 60) {
        setNavVisible(true);
      } else if (windowHeight + currentScrollY >= documentHeight - 100) {
        setNavVisible(false);
      } else if (Math.abs(currentScrollY - lastScrollY) > 6) {
        if (currentScrollY > lastScrollY && !menuOpen) {
          setNavVisible(false);
        } else {
          setNavVisible(true);
        }
      }
      lastScrollY = currentScrollY;

      // Active section spy
      const sectionIds = ["about", "projects", "skills", "journey", "articles", "faq", "contact"];
      const scrollPos = window.scrollY + 240;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPos >= top) {
            setActiveSection(id);
            return;
          }
        }
      }
      if (window.scrollY < 300) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  // Lock body scroll when full menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleSlowScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);

    const el = document.getElementById(sectionId);
    if (!el) return;

    const navbarHeight = 80;
    const targetY =
      el.getBoundingClientRect().top + window.scrollY - navbarHeight;
    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 550;
    let startTime: number | null = null;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = duration ? Math.min((timestamp - startTime) / duration, 1) : 1;
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * ease);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.history.pushState(null, "", `#${sectionId}`);
      }
    };

    requestAnimationFrame(step);
  };

  return (
    <section ref={heroRef} className={styles.heroSection} aria-label="Hero">
      {/* 1. Minimalist Top Navbar (Matching Exact Reference Image) */}
      <header
        className={`${styles.navHeader} ${!navVisible && !menuOpen ? styles.navHidden : ""
          } ${menuOpen ? styles.navOpen : ""}`}
      >
        <div className={styles.navContainer}>
          {/* Brand Wordmark with Paw Print Theme Toggle */}
          <div className={styles.brandGroup}>
            <motion.button
              type="button"
              onClick={toggleTheme}
              className={styles.pawThemeToggleBtn}
              aria-label={theme === "light" ? "Switch to Night mode" : "Switch to Light mode"}
              title={theme === "light" ? "Switch to Night mode" : "Switch to Light mode"}
              whileHover={{ scale: 1.08, rotate: -6 }}
              whileTap={{ scale: 0.88, rotate: 12 }}
              transition={{ type: "spring", stiffness: 500, damping: 24 }}
            >
              <IoPaw className={styles.brandPawIcon} aria-hidden="true" />
            </motion.button>
            <Link href="/" className={styles.brandTextLink} title="Dilshan Works">
              <BrandWordmark className={styles.brandWordmark} />
            </Link>
          </div>

          {/* Right Navigation: Desktop Nav Links ("WORKS", "EXPERTISE", "ABOUT", "BLOG") + CTA */}
          <div className={styles.navRight}>
            <nav className={styles.desktopNav} aria-label="Main Navigation">
              <Link
                href="/projects"
                className={`${styles.navLink} ${activeSection === "projects" ? styles.navLinkActive : ""
                  }`}
              >
                WORKS
                {activeSection === "projects" && (
                  <motion.span
                    layoutId="heroNavActiveLine"
                    className={styles.navActiveIndicator}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
              <a
                href="#skills"
                onClick={(e) => handleSlowScroll(e, "skills")}
                className={`${styles.navLink} ${activeSection === "skills" ? styles.navLinkActive : ""
                  }`}
              >
                EXPERTISE
                {activeSection === "skills" && (
                  <motion.span
                    layoutId="heroNavActiveLine"
                    className={styles.navActiveIndicator}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
              <Link
                href="/about"
                className={`${styles.navLink} ${activeSection === "about" ? styles.navLinkActive : ""
                  }`}
              >
                ABOUT
                {activeSection === "about" && (
                  <motion.span
                    layoutId="heroNavActiveLine"
                    className={styles.navActiveIndicator}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
              <Link
                href="/blog"
                className={`${styles.navLink} ${activeSection === "articles" ? styles.navLinkActive : ""
                  }`}
              >
                BLOG
                {activeSection === "articles" && (
                  <motion.span
                    layoutId="heroNavActiveLine"
                    className={styles.navActiveIndicator}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                )}
              </Link>
            </nav>

            <a
              href={ctaUrl}
              onClick={(e) => {
                if (ctaUrl.startsWith("#")) {
                  handleSlowScroll(e, ctaUrl.replace("#", ""));
                }
              }}
              className={styles.ctaButton}
            >
              {ctaText}
            </a>

            {/* Mobile Right Actions: Minimalist Hamburger Button */}
            <div className={styles.mobileActions}>
              <button
                type="button"
                className={`${styles.hamburgerBtn} ${menuOpen ? styles.hamburgerActive : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={menuOpen}
              >
                <span className={styles.barTop} />
                <span className={styles.barBottom} />
              </button>
            </div>
          </div>
        </div>

        {/* Full-Screen Minimalist Editorial Navigation Overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className={styles.menuOverlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.menuContainer}>
                <nav className={styles.menuNav} aria-label="Overlay Navigation">
                  {[
                    { label: "WORKS", href: "/projects", isAnchor: false },
                    { label: "EXPERTISE", href: "#skills", isAnchor: true },
                    { label: "ABOUT", href: "/about", isAnchor: false },
                    { label: "BLOG", href: "/blog", isAnchor: false },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.35, delay: 0.05 + idx * 0.06 }}
                      className={styles.menuItemWrap}
                    >
                      {item.isAnchor ? (
                        <Link
                          href={item.href}
                          onClick={(e) => handleSlowScroll(e, item.href.replace("#", ""))}
                          className={styles.menuLink}
                        >
                          <span className={styles.menuIndex}>0{idx + 1}</span>
                          <span className={styles.menuLabel}>{item.label}</span>
                        </Link>
                      ) : (
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className={styles.menuLink}
                        >
                          <span className={styles.menuIndex}>0{idx + 1}</span>
                          <span className={styles.menuLabel}>{item.label}</span>
                          <ArrowUpRight size={22} className={styles.menuArrow} />
                        </Link>
                      )}
                    </motion.div>
                  ))}

                  {/* Mobile CTA Button in Menu */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.35, delay: 0.25 }}
                    className={styles.menuCtaWrap}
                  >
                    <a
                      href={ctaUrl}
                      onClick={(e) => {
                        setMenuOpen(false);
                        if (ctaUrl.startsWith("#")) {
                          handleSlowScroll(e, ctaUrl.replace("#", ""));
                        }
                      }}
                      className={styles.menuCtaButton}
                    >
                      {ctaText}
                    </a>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. Main Hero Content — Left-Aligned Headline Matching Reference */}
      <div className={styles.heroContent}>
        <div className={styles.container}>
          <h1 className={styles.displayHeadline}>
            <span className={styles.headlineMask}>
              <motion.span
                className={styles.headlineRow}
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                {portfolioProfile.headline[0]}{" "}
              </motion.span>
            </span>
            <span className={styles.headlineMask}>
              <motion.span
                className={styles.headlineRow}
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                {portfolioProfile.headline[1]}
              </motion.span>
            </span>
          </h1>
        </div>

        {/* 3. Cinematic Looping Banner Video (Retained as Requested) */}
        <motion.div
          className={styles.bannerContainer}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className={styles.bannerFrame}
            style={{ scale: bannerScale, y: bannerY }}
          >
            <video
              key={`${videoUrl}-${desktopVideoUrl}`}
              className={styles.bannerVideo}
              poster={poster || undefined}
              aria-hidden="true"
              autoPlay
              loop
              muted
              playsInline
            >
              {desktopVideoUrl && <source src={desktopVideoUrl} media="(min-width: 769px)" />}
              <source src={videoUrl || "https://res.cloudinary.com/dqfcsavwj/video/upload/ac_none,w_1600,vc_h264,q_auto/v1782389244/hero-video_dimbpq.mp4"} />
            </video>
            <div className={styles.bannerOverlay} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
