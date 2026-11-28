import React from "react";
import Link from "next/link";
import { SkyLabsNavbar } from "@/components/SkyLabsNavbar";
import MainFooter from "@/components/MainFooter";

export default function NotFound() {
  return (
    <div className="themedPageShell">
      <SkyLabsNavbar />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "8rem 1.5rem 5rem",
          textAlign: "center",
          maxWidth: "640px",
          margin: "0 auto",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "0.85rem",
            color: "#ff8bd2",
            fontWeight: 700,
            letterSpacing: "0.1em",
            marginBottom: "0.75rem",
          }}
        >
          404
        </span>
        <h1
          className="themedHeading"
          style={{
            fontFamily: "var(--font-display, 'Plus Jakarta Sans', sans-serif)",
            fontSize: "clamp(2rem, 4vw, 2.75rem)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            margin: "0 0 1rem 0",
          }}
        >
          Page not found
        </h1>
        <p
          className="themedMutedText"
          style={{
            fontSize: "1rem",
            lineHeight: 1.65,
            margin: "0 0 2rem 0",
          }}
        >
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href="/"
            style={{
              backgroundColor: "#ff8bd2",
              color: "#000000",
              fontFamily: "var(--font-display, 'Plus Jakarta Sans', sans-serif)",
              fontWeight: 700,
              fontSize: "0.88rem",
              letterSpacing: "0.02em",
              padding: "0.7rem 1.85rem",
              minWidth: "165px",
              height: "44px",
              boxSizing: "border-box",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              textDecoration: "none",
              boxShadow: "0 2px 12px rgba(255, 139, 210, 0.3)",
            }}
          >
            Back to Home
          </Link>
          <Link href="/projects" className="themedSecondaryBtn">
            Explore Works
          </Link>
        </div>
      </div>
      <MainFooter />
    </div>
  );
}
