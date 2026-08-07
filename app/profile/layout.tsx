import type { Metadata } from "next";
import "./profile.css";

export const metadata: Metadata = {
  title: "江佳浩｜履历型个人主页（对比版）",
  description:
    "江佳浩的履历型个人主页对比版本，展示具身智能、VLA、世界模型、训练系统与机器人部署经历。",
  alternates: { canonical: "/" },
  robots: { index: false, follow: false },
};

export default function ProfileVersionLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
