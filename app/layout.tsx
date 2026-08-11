import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./homepage.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zaleni.github.io"),
  title: "江佳浩｜具身智能算法研究",
  description:
    "江佳浩的学术个人主页：同济大学硕士、上海人工智能实验室研究实习生，研究方向为 VLA / WAM 基础模型与大模型 Infra。",
  keywords: [
    "Jiahao Jiang",
    "江佳浩",
    "Embodied AI",
    "Vision-Language-Action",
    "World-Action Model",
    "WAM",
    "World-Spatial-Action Model",
    "Large-model Infrastructure",
    "Robot Learning",
    "WSA1",
    "Tongji University",
  ],
  authors: [{ name: "Jiahao Jiang", url: "https://github.com/zaleni" }],
  creator: "Jiahao Jiang",
  alternates: { canonical: "/" },
  icons: {
    icon: "/nuclear.png",
    shortcut: "/nuclear.png",
    apple: "/nuclear.png",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "江佳浩｜具身智能算法研究",
    description: "同济大学硕士 · 上海人工智能实验室 Research Intern · VLA / WAM 基础模型 · 大模型 Infra",
    siteName: "江佳浩的学术个人主页",
    images: [{ url: "/og-art.png", width: 1200, height: 630, alt: "江佳浩｜具身智能研究图谱个人主页" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "江佳浩｜具身智能算法研究",
    description: "同济大学硕士 · 上海人工智能实验室 Research Intern · VLA / WAM 基础模型 · 大模型 Infra",
    images: ["/og-art.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2efe7",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
