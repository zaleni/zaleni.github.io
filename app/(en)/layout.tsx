import type { Metadata } from "next";
import "../globals.css";
import "../homepage.css";
import { sharedMetadata, siteViewport } from "../site-metadata";

export const metadata: Metadata = {
  ...sharedMetadata,
  title: "Jiahao Jiang | Embodied AI Research",
  description:
    "Academic homepage of Jiahao Jiang, an M.Eng. student at Tongji University and former research intern in the Physical Intelligence Team at Shanghai AI Laboratory, working on VLA and World-Action foundation models (WSA₁, SageVLA-A2, InternVLA-A1.5) and large-scale embodied pre-training.",
  alternates: {
    canonical: "/en/",
    languages: {
      "zh-CN": "/",
      en: "/en/",
    },
  },
  openGraph: {
    type: "website",
    url: "/en/",
    title: "Jiahao Jiang | Embodied AI Research",
    description:
      "Tongji University M.Eng. · Physical Intelligence Team, Shanghai AI Laboratory · VLA & World-Action Models · Large-Scale Embodied Pre-training",
    siteName: "Jiahao Jiang — Academic Homepage",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
    images: [
      {
        url: "/og-art.png",
        width: 1200,
        height: 630,
        alt: "Jiahao Jiang — Embodied AI research and publications",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jiahao Jiang | Embodied AI Research",
    description:
      "VLA & World-Action Models · Unified Autoregressive Reasoning · Large-Scale Embodied Pre-training",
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
