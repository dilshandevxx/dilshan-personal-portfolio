"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  Save,
  Check,
  Plus,
  Trash2,
  Sliders,
  Globe,
  Share2,
  FileCode,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import styles from "../admin.module.css";
import { CMSGlobalSettings, DEFAULT_GLOBAL_SETTINGS } from "@/services/cmsDataStore";
import { DEFAULT_PROJECT_LINK_COLOR, projectLinkColor } from "@/data/projects";

interface GlobalSettingsViewProps {
  initialSubTab?: "nav" | "branding" | "social" | "footer" | "seo" | "cards";
  settings: CMSGlobalSettings;
  onSave: (settings: Partial<CMSGlobalSettings>) => Promise<void>;
}

const safeSettings = (input?: Partial<CMSGlobalSettings>): CMSGlobalSettings => {
  const isLegacyCta =
    !input?.ctaButtonText ||
    input.ctaButtonText.includes("70K") ||
    input.ctaButtonText.toLowerCase().includes("reader");

  return {
    ...DEFAULT_GLOBAL_SETTINGS,
    ...(input || {}),
    ctaButtonText: isLegacyCta ? DEFAULT_GLOBAL_SETTINGS.ctaButtonText : (input?.ctaButtonText || DEFAULT_GLOBAL_SETTINGS.ctaButtonText),
    ctaButtonUrl:
      isLegacyCta && (!input?.ctaButtonUrl || input.ctaButtonUrl === "/#contact")
        ? DEFAULT_GLOBAL_SETTINGS.ctaButtonUrl
        : input?.ctaButtonUrl || DEFAULT_GLOBAL_SETTINGS.ctaButtonUrl,
    navLinks:
      Array.isArray(input?.navLinks) && input.navLinks.length > 0
        ? input.navLinks
        : DEFAULT_GLOBAL_SETTINGS.navLinks,
    socials:
      Array.isArray(input?.socials) && input.socials.length > 0
        ? input.socials
        : DEFAULT_GLOBAL_SETTINGS.socials,
    projectCardConfig: {
      ...DEFAULT_GLOBAL_SETTINGS.projectCardConfig!,
      ...(input?.projectCardConfig || {}),
    },
  };
};

export const GlobalSettingsView: React.FC<GlobalSettingsViewProps> = ({
  initialSubTab = "nav",
  settings,
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<"nav" | "branding" | "social" | "footer" | "seo" | "cards">(initialSubTab);
  const [formData, setFormData] = useState<CMSGlobalSettings>(() => safeSettings(settings));
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [previewStackExpanded, setPreviewStackExpanded] = useState(false);

  useEffect(() => {
    setFormData(safeSettings(settings));
  }, [settings]);

  useEffect(() => {
    if (initialSubTab) {
      setActiveTab(initialSubTab);
    }
  }, [initialSubTab]);

  const navLinksList = Array.isArray(formData.navLinks) ? formData.navLinks : [];
  const socialsList = Array.isArray(formData.socials) ? formData.socials : [];

  const handleChange = (field: keyof CMSGlobalSettings, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedSuccess(false);
    try {
      await onSave(formData);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  // Nav link helpers
  const handleUpdateNavLink = (index: number, field: string, value: any) => {
    const list = [...navLinksList];
    if (!list[index]) return;
    list[index] = { ...list[index], [field]: value };
    handleChange("navLinks", list);
  };

  const handleAddNavLink = () => {
    const newLink = {
      id: `nav-${Date.now()}`,
      label: "NEW LINK",
      url: "/#",
      order: navLinksList.length + 1,
    };
    handleChange("navLinks", [...navLinksList, newLink]);
  };

  const handleRemoveNavLink = (index: number) => {
    const list = navLinksList.filter((_, idx) => idx !== index);
    handleChange("navLinks", list);
  };

  // Social link helpers
  const handleUpdateSocial = (index: number, field: string, value: any) => {
    const list = [...socialsList];
    if (!list[index]) return;
    list[index] = { ...list[index], [field]: value };
    handleChange("socials", list);
  };

  const handleAddSocial = () => {
    const newSocial = {
      id: `soc-${Date.now()}`,
      platform: "Twitter",
      url: "https://x.com",
      handle: "@handle",
    };
    handleChange("socials", [...socialsList, newSocial]);
  };

  const handleRemoveSocial = (index: number) => {
    const list = socialsList.filter((_, idx) => idx !== index);
    handleChange("socials", list);
  };

  return (
    <div>
      {/* View Header */}
      <div className={styles.viewHeader}>
        <div className={styles.viewTitleGroup}>
          <h1 className={styles.viewTitle}>Global Website Settings</h1>
          <p className={styles.viewSubtitle}>
            Configure site-wide branding, primary navigation, social media channels, footer copy, and SEO metadata.
          </p>
        </div>

        <div className={styles.viewActions}>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? (
              <span className={styles.spinner} style={{ width: 14, height: 14 }} />
            ) : savedSuccess ? (
              <Check size={14} />
            ) : (
              <Save size={14} />
            )}
            <span>{saving ? "Saving..." : savedSuccess ? "Settings Saved" : "Save Settings"}</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className={styles.tabsNav}>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "nav" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("nav")}
        >
          Navigation
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "branding" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("branding")}
        >
          Branding & Theme
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "social" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("social")}
        >
          Social Links
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "footer" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("footer")}
        >
          Footer
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "seo" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("seo")}
        >
          SEO Settings
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "cards" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("cards")}
        >
          Card Line Limits
        </button>
      </div>

      {/* Tab 1: Navigation Links */}
      {activeTab === "nav" && (
        <div className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h3 className={styles.sectionTitle}>Main Navigation Menu</h3>
                <p className={styles.sectionDescription}>
                  Manage the top header navigation links and primary call-to-action button.
                </p>
              </div>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSm}`}
                onClick={handleAddNavLink}
              >
                <Plus size={14} />
                <span>Add Link</span>
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {formData.navLinks.map((link, idx) => (
              <div
                key={link.id || idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.85rem 1rem",
                  backgroundColor: "#141518",
                  border: "1px solid #292b31",
                  borderRadius: "6px",
                }}
              >
                <span style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "#65676e", width: "24px" }}>
                  #{idx + 1}
                </span>

                <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "0.75rem" }}>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={link.label}
                    onChange={(e) => handleUpdateNavLink(idx, "label", e.target.value)}
                    placeholder="Link Label"
                  />
                  <input
                    type="text"
                    className={styles.inputField}
                    value={link.url}
                    onChange={(e) => handleUpdateNavLink(idx, "url", e.target.value)}
                    placeholder="Destination URL (e.g. /projects)"
                  />
                </div>

                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnDanger} ${styles.btnSm}`}
                  onClick={() => handleRemoveNavLink(idx)}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>

          {/* CTA Button Settings */}
          <div style={{ marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid #292b31" }}>
            <h4 style={{ margin: "0 0 0.5rem 0", fontSize: "0.95rem", color: "#f2f2f0" }}>
              Header Call-to-Action Button
            </h4>
            <div className={styles.fieldGrid}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Button Text</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={formData.ctaButtonText || ""}
                  onChange={(e) => handleChange("ctaButtonText", e.target.value)}
                  placeholder="e.g. Say Hello"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Destination URL</label>
                <input
                  type="text"
                  className={styles.inputField}
                  value={formData.ctaButtonUrl || ""}
                  onChange={(e) => handleChange("ctaButtonUrl", e.target.value)}
                  placeholder="e.g. mailto:dilshandev.me@gmail.com"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Branding & Theme */}
      {activeTab === "branding" && (
        <div className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Branding & Visual Tokens</h3>
            <p className={styles.sectionDescription}>
              Configure the studio brand name, wordmark, monogram, and accent color.
            </p>
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Brand Name</label>
              <input
                type="text"
                className={styles.inputField}
                value={formData.brandName}
                onChange={(e) => handleChange("brandName", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Header Wordmark</label>
              <input
                type="text"
                className={styles.inputField}
                value={formData.wordmark}
                onChange={(e) => handleChange("wordmark", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Monogram / Initials</label>
              <input
                type="text"
                className={styles.inputField}
                value={formData.initials}
                onChange={(e) => handleChange("initials", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Edition Subtitle</label>
              <input
                type="text"
                className={styles.inputField}
                value={formData.editionText}
                onChange={(e) => handleChange("editionText", e.target.value)}
              />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Accent Hex Color</label>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <input
                type="color"
                value={formData.accentColor || "#6366f1"}
                onChange={(e) => handleChange("accentColor", e.target.value)}
                style={{
                  width: "40px",
                  height: "36px",
                  border: "1px solid #292b31",
                  borderRadius: "6px",
                  cursor: "pointer",
                  backgroundColor: "transparent",
                }}
              />
              <input
                type="text"
                className={styles.inputField}
                value={formData.accentColor}
                onChange={(e) => handleChange("accentColor", e.target.value)}
                style={{ width: "140px" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Social Links */}
      {activeTab === "social" && (
        <div className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <h3 className={styles.sectionTitle}>Social Media & Direct Channels</h3>
                <p className={styles.sectionDescription}>
                  Link your verified professional networks, code repositories, and communication channels.
                </p>
              </div>
              <button
                type="button"
                className={`${styles.btn} ${styles.btnSecondary} ${styles.btnSm}`}
                onClick={handleAddSocial}
              >
                <Plus size={14} />
                <span>Add Channel</span>
              </button>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {formData.socials.map((soc, idx) => (
              <div
                key={soc.id || idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.85rem 1rem",
                  backgroundColor: "#141518",
                  border: "1px solid #292b31",
                  borderRadius: "6px",
                }}
              >
                <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1.5fr 1fr", gap: "0.75rem" }}>
                  <input
                    type="text"
                    className={styles.inputField}
                    value={soc.platform}
                    onChange={(e) => handleUpdateSocial(idx, "platform", e.target.value)}
                    placeholder="Platform"
                  />
                  <input
                    type="text"
                    className={styles.inputField}
                    value={soc.url}
                    onChange={(e) => handleUpdateSocial(idx, "url", e.target.value)}
                    placeholder="URL"
                  />
                  <input
                    type="text"
                    className={styles.inputField}
                    value={soc.handle}
                    onChange={(e) => handleUpdateSocial(idx, "handle", e.target.value)}
                    placeholder="Handle (e.g. @dilshan)"
                  />
                </div>

                <button
                  type="button"
                  className={`${styles.btn} ${styles.btnDanger} ${styles.btnSm}`}
                  onClick={() => handleRemoveSocial(idx)}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Footer */}
      {activeTab === "footer" && (
        <div className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Footer Content</h3>
            <p className={styles.sectionDescription}>
              Manage the copyright statement and mission note rendered at the base of every page.
            </p>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Copyright Statement</label>
            <input
              type="text"
              className={styles.inputField}
              value={formData.copyrightStatement}
              onChange={(e) => handleChange("copyrightStatement", e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Footer Tagline / Bio</label>
            <textarea
              className={styles.textareaField}
              rows={3}
              value={formData.footerTagline}
              onChange={(e) => handleChange("footerTagline", e.target.value)}
            />
          </div>
        </div>
      )}

      {/* Tab 5: SEO Settings */}
      {activeTab === "seo" && (
        <div className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Default Search & Social SEO Metadata</h3>
            <p className={styles.sectionDescription}>
              Default title, description, and OpenGraph social banner used across the portfolio.
            </p>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Default Page Title</label>
            <input
              type="text"
              className={styles.inputField}
              value={formData.defaultTitle}
              onChange={(e) => handleChange("defaultTitle", e.target.value)}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.formLabel}>Default Description</label>
            <textarea
              className={styles.textareaField}
              rows={3}
              value={formData.defaultDescription}
              onChange={(e) => handleChange("defaultDescription", e.target.value)}
            />
          </div>

          <div className={styles.fieldGrid}>
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Default OG Social Banner Image URL</label>
              <input
                type="text"
                className={styles.inputField}
                value={formData.ogImageUrl}
                onChange={(e) => handleChange("ogImageUrl", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Twitter / X Creator Handle</label>
              <input
                type="text"
                className={styles.inputField}
                value={formData.twitterHandle}
                onChange={(e) => handleChange("twitterHandle", e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Project Card Layout & Line Density */}
      {activeTab === "cards" && (
        <div className={styles.formSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Project Card Layout & Line Limits</h3>
            <p className={styles.sectionDescription}>
              Customize the exact line allocation for titles, small description summaries, and tech stack badge rows on all project cards. Every card on the page dynamically maintains equal height and perfect visual balance.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "2rem", alignItems: "start" }}>
            {/* Control Sliders & Steppers */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {/* Title Lines */}
              <div className={styles.formGroup}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label className={styles.formLabel}>Main Title Line Limit</label>
                  <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "0.82rem", color: "#a3e635", fontWeight: 700 }}>
                    {formData.projectCardConfig?.titleLines || 2} {formData.projectCardConfig?.titleLines === 1 ? "Line" : "Lines"}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={formData.projectCardConfig?.titleLines || 2}
                    onChange={(e) =>
                      handleChange("projectCardConfig", {
                        ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                        titleLines: parseInt(e.target.value, 10),
                      })
                    }
                    style={{ flex: 1, accentColor: "#a3e635", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "0.75rem", color: "#8c909c", minWidth: "40px" }}>
                    1 - 4 lines
                  </span>
                </div>
                <span style={{ fontSize: "0.72rem", color: "#71717a" }}>
                  Number of lines reserved for the project title before clamping with ellipsis.
                </span>
              </div>

              {/* Description Lines */}
              <div className={styles.formGroup}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label className={styles.formLabel}>Small Description Line Limit</label>
                  <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "0.82rem", color: "#a3e635", fontWeight: 700 }}>
                    {formData.projectCardConfig?.descriptionLines || 2} {formData.projectCardConfig?.descriptionLines === 1 ? "Line" : "Lines"}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={formData.projectCardConfig?.descriptionLines || 2}
                    onChange={(e) =>
                      handleChange("projectCardConfig", {
                        ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                        descriptionLines: parseInt(e.target.value, 10),
                      })
                    }
                    style={{ flex: 1, accentColor: "#a3e635", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "0.75rem", color: "#8c909c", minWidth: "40px" }}>
                    1 - 5 lines
                  </span>
                </div>
                <span style={{ fontSize: "0.72rem", color: "#71717a" }}>
                  Lines reserved for the overview synopsis. Automatically ensures all cards align vertically.
                </span>
              </div>

              {/* Tech Stack Lines */}
              <div className={styles.formGroup}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <label className={styles.formLabel}>Tech Stack Badge Rows</label>
                  <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: "0.82rem", color: "#a3e635", fontWeight: 700 }}>
                    {formData.projectCardConfig?.techStackLines || 2} {formData.projectCardConfig?.techStackLines === 1 ? "Row" : "Rows"}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={formData.projectCardConfig?.techStackLines || 2}
                    onChange={(e) =>
                      handleChange("projectCardConfig", {
                        ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                        techStackLines: parseInt(e.target.value, 10),
                      })
                    }
                    style={{ flex: 1, accentColor: "#a3e635", cursor: "pointer" }}
                  />
                  <span style={{ fontSize: "0.75rem", color: "#8c909c", minWidth: "40px" }}>
                    1 - 3 rows
                  </span>
                </div>
                <span style={{ fontSize: "0.72rem", color: "#71717a" }}>
                  Rows allocated for technology pills (e.g. Python, FastAPI, PyTorch, React, Go).
                </span>
              </div>

              {/* Action Links Visibility (Article, Demo, Source, Stack) */}
              <div className={styles.formGroup} style={{ borderTop: "1px solid #292b31", paddingTop: "1.25rem" }}>
                <label className={styles.formLabel} style={{ fontSize: "0.88rem" }}>
                  Action Links Visibility
                </label>
                <span style={{ fontSize: "0.74rem", color: "#8c909c", marginBottom: "0.5rem" }}>
                  Choose which quick actions appear on each project card. Unchecking an item removes it from all cards on the site.
                </span>

                <div className={styles.fieldGrid}>
                  <div style={{ padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "6px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", color: "#f2f2f0", fontSize: "0.84rem", fontWeight: 500 }}>
                      <input
                        type="checkbox"
                        checked={formData.projectCardConfig?.showArticleLink !== false}
                        onChange={(e) =>
                          handleChange("projectCardConfig", {
                            ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                            showArticleLink: e.target.checked,
                          })
                        }
                        style={{ accentColor: "#a3e635", width: "16px", height: "16px" }}
                      />
                      <span>Show &quot;Article&quot; Link</span>
                    </label>
                    <div style={{ fontSize: "0.72rem", color: "#71717a", marginTop: "0.25rem", paddingLeft: "1.6rem" }}>
                      Direct link to the project article / writeup page.
                    </div>
                  </div>

                  <div style={{ padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "6px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", color: "#f2f2f0", fontSize: "0.84rem", fontWeight: 500 }}>
                      <input
                        type="checkbox"
                        checked={formData.projectCardConfig?.showDemoLink !== false}
                        onChange={(e) =>
                          handleChange("projectCardConfig", {
                            ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                            showDemoLink: e.target.checked,
                          })
                        }
                        style={{ accentColor: "#a3e635", width: "16px", height: "16px" }}
                      />
                      <span>Show &quot;Demo&quot; Link</span>
                    </label>
                    <div style={{ fontSize: "0.72rem", color: "#71717a", marginTop: "0.25rem", paddingLeft: "1.6rem" }}>
                      External link to the live running application or demo.
                    </div>
                  </div>

                  <div style={{ padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "6px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", color: "#f2f2f0", fontSize: "0.84rem", fontWeight: 500 }}>
                      <input
                        type="checkbox"
                        checked={formData.projectCardConfig?.showSourceLink !== false}
                        onChange={(e) =>
                          handleChange("projectCardConfig", {
                            ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                            showSourceLink: e.target.checked,
                          })
                        }
                        style={{ accentColor: "#a3e635", width: "16px", height: "16px" }}
                      />
                      <span>Show &quot;Source&quot; Link</span>
                    </label>
                    <div style={{ fontSize: "0.72rem", color: "#71717a", marginTop: "0.25rem", paddingLeft: "1.6rem" }}>
                      External link to the GitHub / Git repository.
                    </div>
                  </div>

                  <div style={{ padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "6px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", color: "#f2f2f0", fontSize: "0.84rem", fontWeight: 500 }}>
                      <input
                        type="checkbox"
                        checked={formData.projectCardConfig?.showStackButton !== false}
                        onChange={(e) =>
                          handleChange("projectCardConfig", {
                            ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                            showStackButton: e.target.checked,
                          })
                        }
                        style={{ accentColor: "#a3e635", width: "16px", height: "16px" }}
                      />
                      <span>Show &quot;Stack▾&quot; Button</span>
                    </label>
                    <div style={{ fontSize: "0.72rem", color: "#71717a", marginTop: "0.25rem", paddingLeft: "1.6rem" }}>
                      Accordion button to toggle the full tech stack breakdown.
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Links Color Customizer */}
              <div className={styles.formGroup} style={{ borderTop: "1px solid #292b31", paddingTop: "1.25rem" }}>
                <label className={styles.formLabel} style={{ fontSize: "0.88rem" }}>
                  Action Links Color
                </label>
                <span style={{ fontSize: "0.74rem", color: "#8c909c", marginBottom: "0.5rem" }}>
                  Customize the highlight color for &quot;Article&quot;, &quot;Demo&quot;, &quot;Source&quot;, and &quot;Stack▾&quot;.
                </span>

                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.85rem", padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "8px" }}>
                  <input
                    type="color"
                    value={projectLinkColor(formData.projectCardConfig?.actionLinksColor)}
                    onChange={(e) =>
                      handleChange("projectCardConfig", {
                        ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                        actionLinksColor: e.target.value,
                      })
                    }
                    style={{
                      width: "38px",
                      height: "38px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      backgroundColor: "transparent",
                    }}
                    title="Choose custom color"
                  />

                  <input
                    type="text"
                    value={projectLinkColor(formData.projectCardConfig?.actionLinksColor)}
                    onChange={(e) =>
                      handleChange("projectCardConfig", {
                        ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                        actionLinksColor: e.target.value,
                      })
                    }
                    placeholder={DEFAULT_PROJECT_LINK_COLOR}
                    className={styles.input}
                    style={{ width: "110px", fontFamily: "var(--font-mono, monospace)", fontSize: "0.85rem", textAlign: "center" }}
                  />

                  {/* Preset Swatches */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", marginLeft: "auto", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.72rem", color: "#71717a", marginRight: "0.2rem" }}>Presets:</span>
                    {[
                      { name: "Blush", color: DEFAULT_PROJECT_LINK_COLOR },
                      { name: "Emerald", color: "#34d399" },
                      { name: "Indigo", color: "#818cf8" },
                      { name: "Amber", color: "#fbbf24" },
                      { name: "Rose", color: "#fb7185" },
                      { name: "Purple", color: "#c084fc" },
                      { name: "White", color: "#f4f4f5" },
                    ].map((preset) => {
                      const isActive = projectLinkColor(formData.projectCardConfig?.actionLinksColor).toLowerCase() === preset.color.toLowerCase();
                      return (
                        <button
                          key={preset.color}
                          type="button"
                          onClick={() =>
                            handleChange("projectCardConfig", {
                              ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                              actionLinksColor: preset.color,
                            })
                          }
                          style={{
                            width: "24px",
                            height: "24px",
                            borderRadius: "50%",
                            backgroundColor: preset.color,
                            border: isActive ? "2px solid #ffffff" : "2px solid transparent",
                            boxShadow: isActive ? "0 0 0 1px #000, 0 0 8px rgba(255,255,255,0.4)" : "none",
                            cursor: "pointer",
                            transition: "transform 0.15s ease",
                          }}
                          title={`${preset.name} (${preset.color})`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className={styles.fieldGrid} style={{ borderTop: "1px solid #292b31", paddingTop: "1.25rem" }}>
                <div style={{ padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "6px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", color: "#f2f2f0", fontSize: "0.84rem", fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={formData.projectCardConfig?.showCategory !== false}
                      onChange={(e) =>
                        handleChange("projectCardConfig", {
                          ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                          showCategory: e.target.checked,
                        })
                      }
                      style={{ accentColor: "#a3e635", width: "16px", height: "16px" }}
                    />
                    <span>Show Category Line (Product, Research, etc.)</span>
                  </label>
                </div>

                <div style={{ padding: "0.85rem", backgroundColor: "#141518", border: "1px solid #292b31", borderRadius: "6px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", cursor: "pointer", color: "#f2f2f0", fontSize: "0.84rem", fontWeight: 500 }}>
                    <input
                      type="checkbox"
                      checked={formData.projectCardConfig?.showDate !== false}
                      onChange={(e) =>
                        handleChange("projectCardConfig", {
                          ...(formData.projectCardConfig || DEFAULT_GLOBAL_SETTINGS.projectCardConfig!),
                          showDate: e.target.checked,
                        })
                      }
                      style={{ accentColor: "#a3e635", width: "16px", height: "16px" }}
                    />
                    <span>Show Date Line (Year / Release Date)</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Live Interactive Card Preview */}
            <div style={{ position: "sticky", top: "80px", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono, monospace)", color: "#92949d", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Interactive Live Preview
              </span>

              <div
                style={{
                  backgroundColor: "#16171b",
                  border: "1px solid #292b31",
                  borderRadius: "14px",
                  overflow: "hidden",
                  padding: "0.85rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                }}
              >
                {/* Image Placeholder */}
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "16 / 10",
                    backgroundColor: "#0d0f12",
                    borderRadius: "8px",
                    border: "1px solid #24262d",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Image
                    src="/images/project_collective.jpg"
                    alt="Sample Preview"
                    fill
                    style={{ objectFit: "cover" }}
                    unoptimized
                  />
                </div>

                {/* Card Content Details */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {/* Title */}
                  <h4
                    style={{
                      margin: "0 0 0.4rem 0",
                      fontSize: "0.98rem",
                      fontWeight: 600,
                      color: "#ffffff",
                      lineHeight: 1.35,
                      WebkitLineClamp: formData.projectCardConfig?.titleLines || 2,
                      WebkitBoxOrient: "vertical",
                      display: "-webkit-box",
                      overflow: "hidden",
                      maxHeight: `calc(1.35em * ${formData.projectCardConfig?.titleLines || 2})`,
                    }}
                  >
                    Enterprise Hybrid RAG Platform with Semantic Cache & Model Inference
                  </h4>

                  {/* Metadata: Category & Date */}
                  {(formData.projectCardConfig?.showCategory !== false || formData.projectCardConfig?.showDate !== false) && (
                    <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontSize: "0.76rem", color: "#8c909c", marginBottom: "0.45rem", fontFamily: "var(--font-mono, monospace)" }}>
                      {formData.projectCardConfig?.showCategory !== false && <span>Product</span>}
                      {formData.projectCardConfig?.showCategory !== false && formData.projectCardConfig?.showDate !== false && (
                        <span>&bull;</span>
                      )}
                      {formData.projectCardConfig?.showDate !== false && <span>October 2026</span>}
                    </div>
                  )}

                  {/* Description */}
                  <p
                    style={{
                      margin: "0 0 0.75rem 0",
                      fontSize: "0.8rem",
                      color: "#888e99",
                      lineHeight: 1.45,
                      WebkitLineClamp: formData.projectCardConfig?.descriptionLines || 2,
                      WebkitBoxOrient: "vertical",
                      display: "-webkit-box",
                      overflow: "hidden",
                      maxHeight: `calc(1.45em * ${formData.projectCardConfig?.descriptionLines || 2})`,
                    }}
                  >
                    Engineered an enterprise retrieval-augmented generation engine with sub-50ms hybrid lexical and dense vector search, reciprocal rank fusion, and Redis semantic caching.
                  </p>

                  {/* Action Links Bar */}
                  {(formData.projectCardConfig?.showArticleLink !== false ||
                    formData.projectCardConfig?.showDemoLink !== false ||
                    formData.projectCardConfig?.showSourceLink !== false ||
                    formData.projectCardConfig?.showStackButton !== false) && (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1.1rem",
                          paddingTop: "0.55rem",
                          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                          fontSize: "0.84rem",
                          fontWeight: 600,
                        }}
                      >
                        {formData.projectCardConfig?.showArticleLink !== false && (
                          <span
                            style={{
                              color: projectLinkColor(formData.projectCardConfig?.actionLinksColor),
                              textDecoration: "underline",
                              textUnderlineOffset: "3px",
                              cursor: "pointer",
                            }}
                          >
                            Article
                          </span>
                        )}
                        {formData.projectCardConfig?.showDemoLink !== false && (
                          <span
                            style={{
                              color: projectLinkColor(formData.projectCardConfig?.actionLinksColor),
                              textDecoration: "underline",
                              textUnderlineOffset: "3px",
                              cursor: "pointer",
                            }}
                          >
                            Demo
                          </span>
                        )}
                        {formData.projectCardConfig?.showSourceLink !== false && (
                          <span
                            style={{
                              color: projectLinkColor(formData.projectCardConfig?.actionLinksColor),
                              textDecoration: "underline",
                              textUnderlineOffset: "3px",
                              cursor: "pointer",
                            }}
                          >
                            Source
                          </span>
                        )}
                        {formData.projectCardConfig?.showStackButton !== false && (
                          <button
                            type="button"
                            onClick={() => setPreviewStackExpanded((prev) => !prev)}
                            style={{
                              background: "transparent",
                              border: "none",
                              padding: 0,
                              font: "inherit",
                              color: projectLinkColor(formData.projectCardConfig?.actionLinksColor),
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.2rem",
                            }}
                            title="Click to toggle stack preview"
                          >
                            Stack{previewStackExpanded ? "▴" : "▾"}
                          </button>
                        )}
                      </div>
                    )}

                  {/* Expanded Stack Pills Preview */}
                  {formData.projectCardConfig?.showStackButton !== false && previewStackExpanded && (
                    <div
                      style={{
                        marginTop: "0.75rem",
                        padding: "0.6rem",
                        backgroundColor: "rgba(0, 0, 0, 0.35)",
                        border: "1px solid rgba(255, 255, 255, 0.08)",
                        borderRadius: "6px",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.35rem",
                      }}
                    >
                      {["Python", "FastAPI", "vLLM", "Qdrant", "Redis", "TypeScript", "React"].map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: "0.66rem",
                            fontFamily: "var(--font-mono, monospace)",
                            padding: "0.15rem 0.45rem",
                            backgroundColor: "rgba(255, 255, 255, 0.06)",
                            border: "1px solid rgba(255, 255, 255, 0.12)",
                            borderRadius: "4px",
                            color: "#d1d5db",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
