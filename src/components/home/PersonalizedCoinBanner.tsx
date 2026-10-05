import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ArrowRight } from "lucide-react";

import { HOME_COIN_PROMO } from "../../data/homeData";

export function PersonalizedCoinBanner() {
  const navigate = useMotionNavigate();
  return (
    <section className="home-coin mx-4 mt-4 overflow-hidden rounded-[22px] border border-[#e7dcc7] bg-[#fffcf5] shadow-[0_7px_22px_rgba(68,47,17,0.09)]" aria-label="Personalized coins">
      <div className="home-coin-layout grid">
        <div className="home-coin-copy flex flex-col items-start justify-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-800">{HOME_COIN_PROMO.eyebrow}</p>
          <h2 className="mt-2 font-display text-[25px] leading-[1.08] text-ink-900 sm:text-[30px]">{HOME_COIN_PROMO.headline}</h2>
          <p className="mt-2 max-w-[28rem] text-[12px] leading-[1.45] text-muted-500 sm:text-[14px]">{HOME_COIN_PROMO.body}</p>
          <button onClick={() => navigate(HOME_COIN_PROMO.ctaTo)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#edc978] px-4 py-2.5 text-[13px] font-medium text-[#132019] shadow-sm transition hover:brightness-105">
            {HOME_COIN_PROMO.cta} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="home-coin-artwork relative overflow-hidden">
          <LoadingImage src={HOME_COIN_PROMO.image} alt="An engraved gold coin in a keepsake gift box" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
          <span className="home-coin-caption">Your story, engraved.</span>
        </div>
      </div>
    </section>
  );
}
