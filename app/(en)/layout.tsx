import type { Metadata } from "next";
import "../globals.css";
import "../homepage.css";
import { sharedMetadata, siteViewport } from "../site-metadata";

export const metadata: Metadata = {
  ...sharedMetadata,
  title: "Jiahao Jiang | Embodied AI Research",
  description:
    "Academic homepage of Jiahao Jiang, a master's student at Tongji University and a research intern at Shanghai AI Laboratory, working on VLA models, World-Action Models, robot learning, and foundation-model training infrastructure.",
  alternates: {
    canonical: "/en.html",
    languages: {
      "zh-CN": "/",
      en: "/en.html",
    },
  },
  openGraph: {
    type: "website",
    url: "/en.html",
    title: "Jiahao Jiang | Embodied AI Research",
    description:
      "Tongji University master's student · Research Intern at Shanghai AI Laboratory · VLA and World-Action Models · Robot learning · Foundation-model training infrastructure",
    siteName: "Jiahao Jiang — Academic Homepage",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    images: [{
      url: "/og-art.png",
      width: 1200,
      height: 630,
      alt: "Jiahao Jiang — embodied AI research and publications",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jiahao Jiang | Embodied AI Research",
    description:
      "VLA and World-Action Models · Robot learning · Foundation-model training infrastructure",
    images: ["/og-art.png"],
  },
};

export const viewport = siteViewport;

export default function EnglishRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
