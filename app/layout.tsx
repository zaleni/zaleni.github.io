import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zaleni.github.io"),
  title: "江佳浩｜具身智能算法研究",
  description:
    "江佳浩的学术个人主页：同济大学硕士、上海人工智能实验室研究实习生，研究方向为具身基础模型、VLA、世界模型与训练基础设施。",
  keywords: [
    "Jiahao Jiang",
    "江佳浩",
    "Embodied AI",
    "Vision-Language-Action",
    "World Model",
    "Robot Learning",
    "WSA1",
    "Tongji University",
  ],
  authors: [{ name: "Jiahao Jiang", url: "https://github.com/zaleni" }],
  creator: "Jiahao Jiang",
  alternates: { canonical: "/" },
  icons: {
    icon: "/avatar.png",
    shortcut: "/avatar.png",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "江佳浩｜具身智能算法研究",
    description: "同济大学硕士 · 上海人工智能实验室 Research Intern · VLA / 世界模型 / 训练 Infra",
    siteName: "江佳浩的学术个人主页",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "江佳浩｜具身智能算法研究个人主页" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "江佳浩｜具身智能算法研究",
    description: "同济大学硕士 · 上海人工智能实验室 Research Intern · VLA / 世界模型 / 训练 Infra",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3f4f6",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
