import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dilshan — AI Infrastructure & Full-Stack Systems Engineer",
    short_name: "Dilshan",
    description:
      "AI infrastructure, distributed systems, RAG architectures, and modern full-stack engineering portfolio by Dilshan.",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#111111",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
