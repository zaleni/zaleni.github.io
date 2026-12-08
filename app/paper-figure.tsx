/* eslint-disable @next/next/no-img-element -- static export serves pre-sized paper figures directly. */
"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "./i18n";

type PaperFigureProps = {
  src: string;
  alt: string;
  title: string;
  locale: Locale;
};

export default function PaperFigure({ src, alt, title, locale }: PaperFigureProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target === dialog) {
        setIsOpen(false);
      }
    };

    dialog.addEventListener("click", handleBackdropClick);
    return () => {
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, [isOpen]);

  return (
    <div className="ed-paper-media">
      <button
        type="button"
        className="ed-paper-figure-btn"
        aria-label={locale === "zh" ? `放大查看「${title}」示意图` : `Enlarge figure for ${title}`}
        onClick={() => setIsOpen(true)}
      >
        <img
          src={src}
          alt={alt}
          width={320}
          height={196}
          loading="lazy"
          decoding="async"
        />
        <span className="ed-paper-zoom-hint" aria-hidden="true">
          {locale === "zh" ? "点击放大" : "Zoom"}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="ed-lightbox"
        aria-labelledby={titleId}
        onClose={() => setIsOpen(false)}
      >
        <div className="ed-lightbox-surface">
          <header className="ed-lightbox-header">
            <p id={titleId}>{title}</p>
            <button
              type="button"
              className="ed-lightbox-close"
              aria-label={locale === "zh" ? "关闭大图预览" : "Close figure preview"}
              onClick={() => setIsOpen(false)}
            >
              {locale === "zh" ? "关闭" : "Close"}
            </button>
          </header>
          <div className="ed-lightbox-body">
            {isOpen && (
              <img
                src={src}
                alt={alt}
                decoding="async"
              />
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
