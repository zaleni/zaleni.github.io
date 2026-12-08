import type { Metadata, Viewport } from "next";

export const sharedMetadata = {
  metadataBase: new URL("https://zaleni.github.io"),
  keywords: [
    "Jiahao Jiang",
    "江佳浩",
    "Embodied AI",
    "Physical Intelligence",
    "Vision-Language-Action",
    "World-Action Model",
    "WAM",
    "World-Spatial-Action Model",
    "Unified Autoregressive",
    "SageVLA-A2",
    "WSA1",
    "InternVLA-A1.5",
    "Large-Scale Embodied Pre-training",
    "Robot Learning",
    "Tongji University",
    "Shanghai AI Laboratory",
  ],
  authors: [{ name: "Jiahao Jiang", url: "https://github.com/zaleni" }],
  creator: "Jiahao Jiang",
  icons: {
    icon: "/nuclear.png",
    shortcut: "/nuclear.png",
    apple: "/nuclear.png",
  },
} satisfies Metadata;

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f3ec",
  colorScheme: "light",
};
