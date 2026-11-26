import React from "react";

interface SectionBadgeProps {
  children: React.ReactNode;
  className?: string;
  theme?: "light" | "green" | "dark";
}

export function SectionBadge({ children, className = "", theme = "light" }: SectionBadgeProps) {
  const themeClasses = {
    light: "bg-white border border-stroke text-primary",
    green: "bg-[#eaf7e2] border border-[#9ce069]/40 text-primary",
    dark: "bg-primary/10 border border-primary/20 text-primary",
  };

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.875rem] font-semibold tracking-[0.05rem] uppercase font-poppins shadow-xs ${themeClasses[theme]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
      {children}
    </div>
  );
}
