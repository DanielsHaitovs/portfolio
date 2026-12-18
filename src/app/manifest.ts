import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { en } from "@/content/copy/en";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${en.role}`,
    short_name: site.name,
    start_url: "/",
    display: "browser",
    background_color: "#000000",
    theme_color: "#000000",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
