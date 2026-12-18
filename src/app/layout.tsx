import type { Metadata, Viewport } from "next";
import { Pwa } from "@/components/pwa";
import localFont from "next/font/local";
import { SiteFrame } from "@/components/site-frame";
import { ConsumerProvider } from "@/components/consumer-provider";
import { CompareProvider } from "@/components/compare-provider";
import { config } from "@/lib/config";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "../fonts/Fraunces-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/Fraunces-SemiBold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
  style: "normal",
});

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: "Homes | Property discovery in Uganda", template: "%s | Homes" },
  description: "Find houses, apartments, land, commercial property and short stays across Uganda with Homes.",
  applicationName: "Homes",
  authors: [{ name: "Homes by db", url: config.siteUrl }],
  manifest: "/manifest.webmanifest",
  icons: { icon: [{ url: "/brand/homes-favicon-light.svg?v=2", type: "image/svg+xml", media: "(prefers-color-scheme: light)" }, { url: "/brand/homes-favicon-dark.svg?v=2", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" }], shortcut: "/favicon.ico?v=2", apple: "/brand/homes-apple-touch-180.png?v=2" },
  openGraph: { images: [{ url: "/brand/homes-open-graph.png", width: 1200, height: 630, alt: "Homes property discovery" }] },
  twitter: { card: "summary_large_image", images: ["/brand/homes-open-graph.png"] },
  appleWebApp: { capable: true, title: "Homes", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F2EA" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0E0B" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = { "@context": "https://schema.org", "@type": "Organization", name: "Homes by db", url: config.siteUrl };
  const themeScript = `(function(){try{var t=localStorage.getItem('homes-theme');if(t!=='light'&&t!=='dark')t='system';var r=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t;var e=document.documentElement;e.dataset.theme=t;e.dataset.resolvedTheme=r;e.style.colorScheme=r}catch(_){}})()`;
  return <html lang="en" data-scroll-behavior="smooth" data-theme="system" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body className={`${inter.variable} ${fraunces.variable}`}>
    <a href="#main" className="skip-link">Skip to content</a>
    <ConsumerProvider><CompareProvider><SiteFrame>{children}</SiteFrame></CompareProvider></ConsumerProvider>
    <Pwa />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replaceAll("<", "\\u003c") }} />
  </body></html>;
}
