"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

function resetOrphanScrollLocks() {
  if (typeof document === "undefined") return;
  if (!document.querySelector('[aria-modal="true"]')) {
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
  }
}

/**
 * Keeps page scrolling 100% native on the browser's compositor thread so pages
 * never stall across browsers or input devices, while handling clean hash anchor
 * navigation and clearing any orphaned body scroll locks after route changes.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    resetOrphanScrollLocks();
  }, [pathname]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const onHashLinkClick = (e: MouseEvent) => {
      const anchor =
        e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const targetEl = document.querySelector(hash);
      if (!targetEl) return;

      e.preventDefault();
      const top =
        targetEl.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    };

    window.addEventListener("pagehide", resetOrphanScrollLocks);
    document.addEventListener("click", onHashLinkClick);

    return () => {
      window.removeEventListener("pagehide", resetOrphanScrollLocks);
      document.removeEventListener("click", onHashLinkClick);
      resetOrphanScrollLocks();
    };
  }, []);

  return <>{children}</>;
}
