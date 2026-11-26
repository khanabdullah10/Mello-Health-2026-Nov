"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export type SlideUpButtonVariant =
  | "primary"
  | "primary-dark"
  | "secondary"
  | "transparent";

interface SlideUpButtonProps {
  children: React.ReactNode;
  variant?: SlideUpButtonVariant;
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
}

const SINE_IN_OUT = [0.445, 0.05, 0.55, 0.95] as const;

const VARIANT_STYLES: Record<
  SlideUpButtonVariant,
  {
    primaryLayer: string;
    secondaryLayer: string;
  }
> = {
  primary: {
    primaryLayer:
      "bg-primary text-white border border-transparent",
    secondaryLayer:
      "bg-secondary text-primary-dark border border-transparent",
  },
  "primary-dark": {
    primaryLayer:
      "bg-primary-dark text-white border border-white/20",
    secondaryLayer:
      "bg-secondary text-primary-dark border border-transparent",
  },
  secondary: {
    primaryLayer:
      "bg-white text-primary-dark border border-transparent",
    secondaryLayer:
      "bg-secondary text-primary-dark border border-transparent",
  },
  transparent: {
    primaryLayer:
      "bg-[#fcfaf7]/15 text-white border border-white/30 backdrop-blur-sm",
    secondaryLayer:
      "bg-[#fcfaf7] text-primary-dark border border-[#fcfaf7]",
  },
};

/**
 * Dual-layer pill button matching AirDoc's GSAP `Button [Hover In/Out]` interaction:
 * translates both stacked label faces upward (-100% over 0.3s ease-in-out) on hover.
 */
export function SlideUpButton({
  children,
  variant = "primary",
  fullWidth = false,
  href,
  onClick,
  className = "",
  ariaLabel,
  type = "button",
}: SlideUpButtonProps) {
  const [hovered, setHovered] = useState(false);
  const styles = VARIANT_STYLES[variant];

  const baseContainerClass = `group relative inline-flex flex-col overflow-hidden rounded-full font-poppins font-semibold text-sm sm:text-[15px] leading-none tracking-[-0.01em] cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  const layerBaseClass =
    "flex items-center justify-center w-full rounded-full px-8 sm:px-10 py-4 whitespace-nowrap";

  const content = (
    <>
      <motion.span
        aria-hidden={false}
        animate={{ y: hovered ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease: SINE_IN_OUT }}
        className={`${layerBaseClass} ${styles.primaryLayer}`}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        initial={{ y: "0%" }}
        animate={{ y: hovered ? "-100%" : "0%" }}
        transition={{ duration: 0.3, ease: SINE_IN_OUT }}
        className={`absolute inset-x-0 top-full ${layerBaseClass} ${styles.secondaryLayer}`}
      >
        {children}
      </motion.span>
    </>
  );

  const hoverHandlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: () => setHovered(false),
  };

  if (href) {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className={baseContainerClass}
        {...hoverHandlers}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseContainerClass}
      {...hoverHandlers}
    >
      {content}
    </button>
  );
}
