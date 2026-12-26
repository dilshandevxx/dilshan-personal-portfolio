import { portfolioProfile } from "./content";

export interface SiteConfig {
  name: string;
  siteName: string;
  tagline: string;
  sidebarBio: string;
  social: {
    github: string;
    linkedin: string;
    facebook: string;
    x: string;
    email: string;
  };
  navigation: Array<{
    label: string;
    icon: string;
    path: string;
  }>;
}

export const siteConfig: SiteConfig = {
  name: "Dilshan",
  siteName: "heydilshan.me",
  tagline: "AI Infrastructure Engineer, Full-Stack Developer & Distributed Systems Architect.",
  sidebarBio: portfolioProfile.intro,
  social: {
    github: "https://github.com/dilshandevxx",
    linkedin: "https://linkedin.com/in/heydilshan/",
    facebook: "https://www.facebook.com/dilshan.here",
    x: "https://x.com/dilshanverse",
    email: portfolioProfile.email,
  },
  navigation: [
    { label: "Blog", icon: "book", path: "/blog" },
    { label: "Guides", icon: "compass", path: "/guides" },
    { label: "Projects", icon: "folder", path: "/projects" },
    { label: "About me", icon: "user", path: "/about" },
  ],
};

