import type { Metadata } from "next";
import "../globals.css";
import "../homepage.css";
import { sharedMetadata, siteViewport } from "../site-metadata";

export const metadata: Metadata = {
  ...sharedMetadata,
  title: "江佳浩｜具身智能算法研究",
  description:
    "江佳浩的学术个人主页：同济大学电子信息硕士，曾任上海人工智能实验室 Physical Intelligence Team 科研实习生，研究方向为通用具身智能算法、VLA / WAM 基础模型与大规模具身预训练与数据。",
  alternates: {
    canonical: "/",
    languages: {
      "zh-CN": "/",
      en: "/en/",
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "江佳浩｜具身智能算法研究",
    description:
      "同济大学硕士 · 上海人工智能实验室 Physical Intelligence Team · VLA / WAM 基础模型 · 大规模具身预训练与数据",
    siteName: "江佳浩的学术个人主页",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/og-art.png",
        width: 1200,
        height: 630,
        alt: "江佳浩｜具身智能算法研究个人主页",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "江佳浩｜具身智能算法研究",
    description:
      "同济大学硕士 · 上海人工智能实验室 Physical Intelligence Team · VLA / WAM 基础模型 · 大规模具身预训练与数据",
    images: ["/og-art.png"],
  },
};

export const viewport = siteViewport;

export default function ChineseRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
