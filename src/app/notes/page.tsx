import React from "react";
import { BlogFeed } from "@/components/BlogFeed";
import { SkyLabsNavbar } from "@/components/SkyLabsNavbar";
import MainFooter from "@/components/MainFooter";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `Notes & Blog — ${siteConfig.siteName}`,
  description: "Guides, tutorials, and notes on code and systems engineering.",
};

export default function NotesPage() {
  return (
    <div className="themedPageShell">
      <SkyLabsNavbar />
      <div style={{ flex: 1, maxWidth: "1040px", width: "100%", margin: "0 auto", padding: "7rem 1.5rem 5rem", boxSizing: "border-box" }}>
        <BlogFeed />
      </div>
      <MainFooter />
    </div>
  );
}
