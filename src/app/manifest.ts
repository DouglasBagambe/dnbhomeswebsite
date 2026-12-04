import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Homes", short_name: "Homes", description: "Property discovery in Uganda", start_url: "/", display: "standalone", background_color: "#f7f8f6", theme_color: "#0b8a57", icons: [
    { src: "/brand/homes-pwa-192.png", sizes: "192x192", type: "image/png" },
    { src: "/brand/homes-pwa-512.png", sizes: "512x512", type: "image/png" },
    { src: "/brand/homes-pwa-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ] };
}
