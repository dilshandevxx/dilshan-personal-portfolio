import HeroSkyLabs from "@/components/cover/sections/HeroSkyLabs";
import AboutShowcaseBanner from "@/components/cover/sections/AboutShowcaseBanner";
import SelectedWork from "@/components/cover/sections/SelectedWork";
import SkillsGrid from "@/components/cover/sections/SkillsGrid";
import JourneySection from "@/components/cover/sections/JourneySection";
import InsightsSection from "@/components/cover/sections/InsightsSection";
import ContactSection from "@/components/cover/sections/ContactSection";
import MainFooter from "@/components/MainFooter";
import { Metadata } from "next";
import { portfolioProfile } from "@/data/content";

export const metadata: Metadata = {
  title: "Dilshan — AI Infrastructure & Full-Stack Systems Engineer",
  description:
    portfolioProfile.intro,
  alternates: {
    canonical: "https://heydilshan.me",
  },
  openGraph: {
    title: "Dilshan — AI Infrastructure & Full-Stack Systems Engineer",
    description:
      portfolioProfile.intro,
    url: "https://heydilshan.me",
    type: "website",
  },
};

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Dilshan",
    url: "https://heydilshan.me",
    email: "mailto:" + portfolioProfile.email,
    jobTitle: "AI Infrastructure & Full-Stack Systems Engineer",
    sameAs: [
      "https://github.com/dilshandevxx",
      "https://linkedin.com/in/heydilshan/",
      "https://x.com/dilshanverse",
    ],
    knowsAbout: [
      "AI Infrastructure",
      "LLM Inference & vLLM",
      "Retrieval-Augmented Generation (RAG)",
      "Distributed Systems",
      "Kubernetes & Cloud Infrastructure",
      "Next.js & TypeScript",
      "Python & FastAPI",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dilshan — AI Infrastructure & Systems Engineering Portfolio",
    url: "https://heydilshan.me",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <HeroSkyLabs />
      <AboutShowcaseBanner />
      <SelectedWork />
      <SkillsGrid />
      <JourneySection />
      <InsightsSection />
      <ContactSection canSend={Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim())} />
      <MainFooter />
    </>
  );
}
