import type { Metadata } from "next";
import ResumeClient from "./ResumeClient";

export const metadata: Metadata = {
  title: "Resume / CV — Dilshan (AI Infrastructure & Systems Engineer)",
  description:
    "Curriculum Vitae, technical competencies, engineering experience, and education of Dilshan — AI Infrastructure & Full-Stack Systems Engineer.",
  alternates: {
    canonical: "https://heydilshan.me/resume",
  },
  openGraph: {
    title: "Resume / CV — Dilshan",
    description:
      "AI Infrastructure & Full-Stack Systems Engineer resume, core competencies, and selected open-source architecture.",
    url: "https://heydilshan.me/resume",
    type: "profile",
  },
};

export default function ResumeRoutePage() {
  return <ResumeClient />;
}
