"use client";

import React from "react";
import Link from "next/link";
import { ArrowRightCircle } from "../icons/Icons";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "white" | "dark";
  showArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  showArrow = true,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3.5 text-base font-medium tracking-[0.01rem] transition-all duration-300 group disabled:opacity-60 disabled:cursor-not-allowed";

  const variantClasses = {
    primary:
      "bg-secondary text-primary hover:bg-[#8fd55b] shadow-sm active:scale-[0.98]",
    outline:
      "border border-stroke text-primary bg-white hover:border-primary active:scale-[0.98]",
    white:
      "bg-white text-primary hover:bg-neutral-100 shadow-sm active:scale-[0.98]",
    dark:
      "bg-primary text-white hover:bg-primary-dark active:scale-[0.98]",
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      <span className="font-poppins whitespace-nowrap">{children}</span>
      {showArrow && (
        <span className="transition-transform duration-300 group-hover:translate-x-1 flex items-center justify-center">
          <ArrowRightCircle className="w-5 h-5 flex-shrink-0" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={combinedClasses}
    >
      {content}
    </button>
  );
}
