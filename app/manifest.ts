import type { MetadataRoute } from "next";

import { seo } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aceraa: AI study app for JEE Physics",
    short_name: "Aceraa",
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#1c1c1a",
    theme_color: "#1c1c1a",
    lang: "en-IN",
    categories: ["education"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/aceraa-logo.jpeg", sizes: "1600x1600", type: "image/jpeg" },
    ],
  };
}
