import React from "react";

interface BrandMarkProps {
  className?: string;
  showLogo?: boolean;
}

export default function BrandMark({
  className = "",
  showLogo = true,
}: BrandMarkProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {showLogo && (
        <img
          src="/assets/generated/nexora-logo.dim_1024x256.png"
          alt="Nexora"
          className="h-8 w-auto"
        />
      )}
      {!showLogo && (
        <span className="text-2xl font-bold nexora-text-gradient">Nexora</span>
      )}
    </div>
  );
}
