"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  { id: "hybrid-about", index: "01", label: "关于我" },
  { id: "hybrid-publications", index: "02", label: "论文" },
  { id: "hybrid-experience", index: "03", label: "经历" },
  { id: "hybrid-awards", index: "04", label: "竞赛荣誉" },
] as const;

type SectionId = (typeof navItems)[number]["id"];

export default function SectionNavLinks() {
  const [activeId, setActiveId] = useState<SectionId>("hybrid-about");
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const links = linksRef.current;
    const nav = links?.closest(".hybrid-nav") as HTMLElement | null;
    if (!links || !nav) return;

    const sections = navItems.map((item) => ({
      id: item.id,
      element: document.getElementById(item.id),
    }));
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;
      const activationLine = nav.getBoundingClientRect().bottom + 8;
      let nextId: SectionId = navItems[0].id;

      for (const section of sections) {
        if (!section.element) continue;
        if (section.element.getBoundingClientRect().top <= activationLine) {
          nextId = section.id;
        } else {
          break;
        }
      }

      setActiveId((currentId) => currentId === nextId ? currentId : nextId);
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

  return (
    <div className="hybrid-nav-links" ref={linksRef}>
      {navItems.map((item) => {
        const isActive = activeId === item.id;

        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "location" : undefined}
            onClick={() => setActiveId(item.id)}
          >
            <small aria-hidden="true">{item.index}</small>
            <span>{item.label}</span>
          </a>
        );
      })}
    </div>
  );
}
