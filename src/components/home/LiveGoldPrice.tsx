import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Coins } from "lucide-react";
import { HOME_METAL_QUOTES } from "../../data/homeData";

export function LiveGoldPrice({ appearance = "default" }: { appearance?: "default" | "glass" }) {
  const navigate = useMotionNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const strip = scrollRef.current;
    if (!strip) return;
    const shell = strip.closest('.home-design') || strip;
    const observer = new ResizeObserver(([entry]) => {
      const isCompact = entry.contentRect.width < 460;
      setCompact(isCompact);
      if (!isCompact) strip.scrollLeft = 0;
    });
    observer.observe(shell);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', updatePreference);
    };
  }, []);

  useEffect(() => {
    const strip = scrollRef.current;
    if (!strip || !compact || interacting || reducedMotion) return;
    let frame = 0;
    let previous = 0;
    let position = strip.scrollLeft;
    const roll = (time: number) => {
      const loopWidth = strip.scrollWidth / 2;
      if (previous && loopWidth > 0) {
        position = (position + Math.min(time - previous, 50) * 0.025) % loopWidth;
        strip.scrollLeft = position;
      }
      previous = time;
      frame = requestAnimationFrame(roll);
    };
    frame = requestAnimationFrame(roll);
    return () => cancelAnimationFrame(frame);
  }, [compact, interacting, reducedMotion]);

  return (
    <section className={`home-quotes mx-3 mt-3${appearance === "glass" ? " home-quotes-glass" : ""}`} aria-label="Live gold and silver prices">
      <div className="relative rounded-[20px] bg-brand-white px-2 py-3 shadow-[0_8px_24px_rgba(61,43,16,0.08)] sm:px-3">
        <div ref={scrollRef} onMouseEnter={() => setInteracting(true)} onMouseLeave={() => setInteracting(false)} onFocus={() => setInteracting(true)} onBlur={() => setInteracting(false)} onPointerDown={() => setInteracting(true)} onPointerUp={() => setInteracting(false)} onPointerCancel={() => setInteracting(false)} className={`home-quotes-scroll flex flex-nowrap snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden${compact && !reducedMotion ? ' home-quotes-ticker' : ''}`} tabIndex={0} role="region" aria-label="Gold and silver rates. Scroll horizontally for more rates.">
          {[...HOME_METAL_QUOTES, ...(compact && !reducedMotion ? HOME_METAL_QUOTES : [])].map((quote, index) => (
            <div
              key={`${quote.id}-${index}`}
              aria-hidden={index >= HOME_METAL_QUOTES.length ? true : undefined}
              className={`flex shrink-0 snap-start items-center gap-1 px-1.5 ${index < HOME_METAL_QUOTES.length - 1 ? "border-r border-line-200" : ""}`}
            >
              {quote.image ? (
                <LoadingImage
                  src={quote.image}
                  alt={quote.imageAlt || ""}
                  className="h-7 w-7 shrink-0 rounded-full object-cover sm:h-8 sm:w-8"
                  loading="lazy"
                />
              ) : (
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-cream text-slate-500 sm:h-8 sm:w-8">
                  <Coins size={17} strokeWidth={1.6} />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-medium text-muted-500 sm:text-[10px]">{quote.label}</p>
                <p data-motion-value className="whitespace-nowrap text-[11px] font-bold leading-tight text-ink-900 sm:text-[13px]">
                  {quote.price}<span className="ml-0.5 text-[9px] font-medium text-muted-500">/g</span>
                </p>
                <div className="flex items-center gap-1 text-[10px] font-semibold text-brand-positive">
                  <span>{quote.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => navigate("/prices")}
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-forest-900 text-brand-light-gold shadow-md sm:right-3"
          aria-label="View all gold prices"
        >
          <ArrowRight size={17} />
        </button>
      </div>
    </section>
  );
}
