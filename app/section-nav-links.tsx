"use client";

import { useEffect, useRef, useState } from "react";
import { localePath, type Locale } from "./i18n";

const navItems = [
  { id: "about", zh: "关于我", en: "About" },
  { id: "publications", zh: "论文与研究", en: "Publications" },
  { id: "experience", zh: "工作与实习", en: "Experience" },
  { id: "awards", zh: "竞赛与荣誉", en: "Honors" },
] as const;

type SectionId = (typeof navItems)[number]["id"];

export default function SectionNavLinks({ locale }: { locale: Locale }) {
  const [activeId, setActiveId] = useState<SectionId>("about");
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const links = linksRef.current;
    const nav = links?.closest(".ed-nav") as HTMLElement | null;
    if (!links || !nav) return;

    const sections = navItems.map((item) => ({
      id: item.id,
      element: document.getElementById(item.id),
    }));
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;
      const activationLine = nav.getBoundingClientRect().bottom + 24;
      let nextId: SectionId = navItems[0].id;

      for (const section of sections) {
        if (!section.element) continue;
        if (section.element.getBoundingClientRect().top <= activationLine) {
          nextId = section.id;
        } else {
          break;
        }
      }

      setActiveId((currentId) => (currentId === nextId ? currentId : nextId));
    };

    const scheduleUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("pageshow", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("pageshow", scheduleUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  useEffect(() => {
    const links = linksRef.current;
    const activeLink = links?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!links || !activeLink) return;

    const linksRect = links.getBoundingClientRect();
    const activeRect = activeLink.getBoundingClientRect();
    let nextLeft = links.scrollLeft;

    if (activeRect.left < linksRect.left) {
      nextLeft -= linksRect.left - activeRect.left + 8;
    } else if (activeRect.right > linksRect.right) {
      nextLeft += activeRect.right - linksRect.right + 8;
    }

    if (Math.abs(nextLeft - links.scrollLeft) > 1) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      links.scrollTo({ left: nextLeft, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [activeId]);

  const languageHref = (targetLocale: Locale) => `${localePath(targetLocale)}#${activeId}`;

  return (
    <div className="ed-nav-controls">
      <div className="ed-nav-links" ref={linksRef}>
        {navItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              onClick={() => setActiveId(item.id)}
            >
              {item[locale]}
            </a>
          );
        })}
      </div>

      <div
        className="ed-lang-switch"
        role="group"
        aria-label={locale === "zh" ? "语言切换" : "Language selection"}
      >
        {(["zh", "en"] as const).map((targetLocale) => (
          <a
            key={targetLocale}
            href={languageHref(targetLocale)}
            hrefLang={targetLocale === "zh" ? "zh-CN" : "en"}
            lang={targetLocale === "zh" ? "zh-CN" : "en"}
            aria-label={targetLocale === "zh" ? "切换至中文" : "Switch to English"}
            aria-current={locale === targetLocale ? "page" : undefined}
          >
            {targetLocale === "zh" ? "中" : "EN"}
          </a>
        ))}
      </div>
    </div>
  );
}
