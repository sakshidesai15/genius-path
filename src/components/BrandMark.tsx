import React from "react";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "h-16 w-16",
  md: "h-20 w-20",
  lg: "h-24 w-24",
  xl: "h-28 w-28",
};

export default function BrandMark({ size = "md", className = "" }: BrandMarkProps) {
  const logoSrc = "/geniuspath-logo.jpeg";

  return (
    <div
      className={`overflow-hidden rounded-xl bg-[#0F172A] ring-1 ring-white/5 shadow-md shadow-black/10 ${sizeClasses[size]} ${className}`}
    >
      <img
        src={logoSrc}
        alt="Genius Path logo"
        className="h-full w-full object-contain"
        loading="eager"
      />
    </div>
  );
}
