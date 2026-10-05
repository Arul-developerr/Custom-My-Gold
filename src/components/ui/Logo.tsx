/**
 * CUSTOM MY GOLD brand components (Single Source of Truth).
 *
 * Uses the supplied official gold pouring emblem, unchanged.
 * All screens must import from this file, never duplicate the logo.
 */

import { LoadingImage } from '../loading/LoadingImage';
import { BRAND_EMBLEM_SRC } from '../../data/brand';

interface LogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

const sizes = {
  sm: { tree: 28, title: "text-sm", tagline: "text-[8px]" },
  md: { tree: 40, title: "text-lg", tagline: "text-[9px]" },
  lg: { tree: 64, title: "text-2xl", tagline: "text-[10px]" },
};

/**
 * The existing square logo slot stays fixed; contain preserves the artwork's
 * original aspect ratio. Percentage sizing fills existing splash containers.
 */
export function BrandMark({ size = 40, className }: { size?: number | '100%'; className?: string }) {
  return (
    <LoadingImage
      src={BRAND_EMBLEM_SRC}
      fetchPriority="high"
      alt="CUSTOM MY GOLD emblem"
      width={typeof size === 'number' ? size : undefined}
      height={typeof size === 'number' ? size : undefined}
      className={className}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "block",
        flexShrink: 0,
      }}
    />
  );
}

export function Logo({ variant = "dark", size = "md", showWordmark = true, className = "" }: LogoProps) {
  const s = sizes[size];
  const titleColor = variant === "dark" ? "text-forest-800" : "text-cream-100";
  const taglineColor = variant === "dark" ? "text-muted-500" : "text-cream-200/80";

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <BrandMark size={s.tree} />
      {showWordmark && (
        <div className="text-center mt-1">
          <div className={`font-display tracking-[0.12em] ${s.title} ${titleColor}`}>
            CUSTOM MY GOLD
          </div>
          <div className={`tracking-[0.15em] uppercase ${s.tagline} ${taglineColor} mt-0.5`}>
            Growing Value. Enriching Lives.
          </div>
        </div>
      )}
    </div>
  );
}
