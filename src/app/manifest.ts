import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Homes", short_name: "Homes", description: "Find homes, land and short stays across Uganda", start_url: "/", display: "standalone", id: "/", scope: "/", lang: "en", categories: ["lifestyle", "shopping"], background_color: "#F6F2EA", theme_color: "#17382F", icons: [
    { src: "/brand/homes-pwa-192.png", sizes: "192x192", type: "image/png" },
    { src: "/brand/homes-pwa-512.png", sizes: "512x512", type: "image/png" },
    { src: "/brand/homes-pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ] };
}
