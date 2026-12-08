"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "./i18n";

type CopyEmailButtonProps = {
  email: string;
  locale: Locale;
};

export default function CopyEmailButton({ email, locale }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
  }, []);

  const handleCopy = async () => {
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const input = document.createElement("textarea");
        input.value = email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        success = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 1800);
    }
  };

  const label = copied
    ? locale === "zh" ? "已复制" : "Copied"
    : locale === "zh" ? "复制" : "Copy";

  const ariaLabel = copied
    ? locale === "zh" ? "邮箱已复制到剪贴板" : "Email copied to clipboard"
    : locale === "zh" ? `复制邮箱 ${email}` : `Copy email ${email}`;

  return (
    <button
      type="button"
      className="ed-copy-btn"
      data-copied={copied ? "true" : "false"}
      aria-label={ariaLabel}
      onClick={handleCopy}
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}
