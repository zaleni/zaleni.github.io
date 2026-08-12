import type { Metadata, Viewport } from "next";

export const sharedMetadata = {
  metadataBase: new URL("https://zaleni.github.io"),
  keywords: [
    "Jiahao Jiang",
    "江佳浩",
    "Embodied AI",
    "Vision-Language-Action",
    "World-Action Model",
    "WAM",
    "World-Spatial-Action Model",
    "Foundation Model Infrastructure",
    "Robot Learning",
    "WSA1",
    "Tongji University",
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
  themeColor: "#f2efe7",
  colorScheme: "light",
};
