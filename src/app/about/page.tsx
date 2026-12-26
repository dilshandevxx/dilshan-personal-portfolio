import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Dilshan — AI Infrastructure & Systems Engineer",
  description:
    "Background, engineering philosophy, timeline, tools, and open-source writing by Dilshan.",
  alternates: {
    canonical: "https://heydilshan.me/about",
  },
  openGraph: {
    title: "About Dilshan — AI Infrastructure & Systems Engineer",
    description:
      "Background, engineering timeline, and architecture writing by Dilshan.",
    url: "https://heydilshan.me/about",
    type: "profile",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
