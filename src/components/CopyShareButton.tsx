"use client";

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

interface CopyShareButtonProps {
  urlPath: string;
  label?: string;
  className?: string;
}

export function CopyShareButton({
  urlPath,
  label = "Share Link",
  className,
}: CopyShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const fullUrl =
      typeof window !== "undefined"
        ? urlPath.startsWith("http")
          ? urlPath
          : `${window.location.origin}${urlPath}`
        : `https://heydilshan.me${urlPath}`;

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          url: fullUrl,
        });
        return;
      }
    } catch {
      // Fallback to clipboard copy
    }

    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={className}
      style={
        className
          ? undefined
          : {
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              background: "transparent",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#e2e8f0",
              padding: "0.55rem 1.1rem",
              fontSize: "0.84rem",
              fontWeight: 600,
              cursor: "pointer",
            }
      }
      title="Copy shareable link"
    >
      {copied ? <Check size={14} /> : <Share2 size={14} />}
      <span>{copied ? "Link Copied" : label}</span>
    </button>
  );
}
