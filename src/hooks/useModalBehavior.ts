"use client";

import { useEffect } from "react";

/**
 * Coordinates body scroll-locking, ambient animation pausing via `body.modal-open`,
 * and Escape key dismissal safely using actual mounted `[aria-modal="true"]` checks
 * so body scrolling can never stay locked after transitions or unmount.
 */
export function useModalBehavior(
  isOpen: boolean,
  onClose: () => void,
  disableEscape = false
) {
  useEffect(() => {
    if (!isOpen) return;

    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";

    return () => {
      // Wait one micro-tick for React DOM unmount so stacked modals are counted accurately
      queueMicrotask(() => {
        if (!document.querySelector('[aria-modal="true"]')) {
          document.body.classList.remove("modal-open");
          document.body.style.overflow = "";
        }
      });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || disableEscape) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, disableEscape, onClose]);
}
