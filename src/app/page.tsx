import HeroSkyLabs from "@/components/cover/sections/HeroSkyLabs";
import AboutMe from "@/components/cover/sections/AboutMe";
import AboutShowcaseBanner from "@/components/cover/sections/AboutShowcaseBanner";
import SelectedWork from "@/components/cover/sections/SelectedWork";
import SkillsGrid from "@/components/cover/sections/SkillsGrid";
import JourneySection from "@/components/cover/sections/JourneySection";
import InsightsSection from "@/components/cover/sections/InsightsSection";
import FaqSection from "@/components/cover/sections/FaqSection";
import ContactSection from "@/components/cover/sections/ContactSection";
import PreFooterBanner from "@/components/cover/sections/PreFooterBanner";
import MainFooter from "@/components/MainFooter";
import { Metadata } from "next";
import { portfolioProfile } from "@/data/content";
import { getHomepageMedia } from "@/sanity/homepage";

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

export default async function Home() {
  const { home, images } = await getHomepageMedia();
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
      <HeroSkyLabs videoUrl={home?.heroVideoUrl} desktopVideoUrl={home?.heroDesktopVideoUrl} poster={home?.heroPosterUrl} />
      <AboutMe />
      <AboutShowcaseBanner src={home?.aboutBannerUrl} alt={home?.aboutBannerAlt} />
      <SelectedWork featured={home?.featuredProjects} images={images} />
      <SkillsGrid images={images} />
      <JourneySection src={home?.journeyImageUrl} alt={home?.journeyImageAlt} />
      <InsightsSection images={images} />
      <FaqSection />
      <ContactSection canSend={Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim())} />
      <PreFooterBanner />
      <MainFooter />
    </>
  );
}
