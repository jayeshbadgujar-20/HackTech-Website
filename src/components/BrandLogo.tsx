import { Gem } from "lucide-react";
import { siteConfig } from "@/data/config";

interface BrandLogoProps {
  inverted?: boolean;
  showTagline?: boolean;
}

export function BrandLogo({
  inverted = false,
  showTagline = false,
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none group">
      <span
        className={`inline-flex items-center justify-center w-9 h-9 rounded-xl backdrop-blur-md transition-all duration-300 group-hover:scale-105 ${
          inverted
            ? "bg-white/10 border border-[#60A5FA]/50 text-[#60A5FA]"
            : "glass-pill border-accent/40 text-accent"
        }`}
      >
        <Gem className="w-[18px] h-[18px]" strokeWidth={1.7} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[22px] tracking-[0.03em] font-semibold ${
            inverted ? "text-[#F2EFE8]" : "text-fg"
          }`}
        >
          {siteConfig.name}
        </span>
        {showTagline && (
          <span
            className={`text-[10px] tracking-[0.2em] uppercase mt-1 ${
              inverted ? "text-[#93C5FD]" : "text-accent"
            }`}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
