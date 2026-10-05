import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";

import { ArrowRight } from "lucide-react";
import { HOME_HERO } from "../../data/homeData";

export function HeroBanner() {
  const navigate = useMotionNavigate();

  return (
    <section className="home-hero relative mx-3 mt-3 min-h-[286px] overflow-hidden rounded-[24px] bg-forest-900 text-brand-white shadow-[0_10px_26px_rgba(14,38,25,0.14)] sm:min-h-[310px]">
      <LoadingImage
        src={HOME_HERO.image}
        alt="An engraved gold coin presented in an emerald gift box"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />
      <div className="home-hero-shade absolute inset-0 bg-forest-900/10" aria-hidden="true" />
      <div className="relative z-10 flex min-h-[286px] items-center px-5 py-6 sm:min-h-[310px] sm:px-8">
        <div className="max-w-[62%] sm:max-w-[58%]">
          <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-brand-light-gold sm:text-[10px]">
            {HOME_HERO.eyebrow}
          </p>
          <h1 className="font-display text-[31px] font-semibold uppercase leading-[0.98] tracking-[-0.025em] text-brand-white sm:text-[38px]">
            {HOME_HERO.headline.split(" ").map((word) => <span key={word} className="block">{word}</span>)}
          </h1>
          <p className="mt-4 text-[13px] font-medium text-brand-white sm:text-sm">{HOME_HERO.descriptor}</p>
          <p className="mt-1 text-[12px] leading-snug text-brand-white/85 sm:text-[13px]">{HOME_HERO.body}</p>
          <button
            type="button"
            onClick={() => navigate(HOME_HERO.ctaTo)}
            className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-brand-light-gold px-4 text-[12px] font-semibold text-forest-900 transition hover:bg-brand-champagne active:scale-[0.98] sm:px-5 sm:text-[13px]"
          >
            {HOME_HERO.cta}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
      <div className="home-hero-note" aria-hidden="true">SMALL<br />GRAMS<br />BIG<br />STORIES<span /></div>
      <div className="home-hero-dots" aria-hidden="true"><span /><span /><span /><span /></div>
    </section>
  );
}
