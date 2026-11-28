import React from "react";
import { siteConfig } from "@/data/siteConfig";
import { GuidesView } from "@/components/GuidesView";
import { SkyLabsNavbar } from "@/components/SkyLabsNavbar";
import MainFooter from "@/components/MainFooter";

export const metadata = {
  title: "Guides & References — " + siteConfig.siteName,
  description:
    "Curated roadmaps, architectural deep dives, and system implementation playbooks.",
};

export default function GuidesPage() {
  return (
    <div className="themedPageShell">
      <SkyLabsNavbar />
      <div style={{ flex: 1, maxWidth: "1040px", width: "100%", margin: "0 auto", padding: "7rem 1.5rem 5rem", boxSizing: "border-box" }}>
        <GuidesView />
      </div>
      <MainFooter />
    </div>
  );
}
