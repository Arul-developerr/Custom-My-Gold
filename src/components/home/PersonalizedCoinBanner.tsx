import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ArrowRight } from "lucide-react";

import { HOME_COIN_PROMO } from "../../data/homeData";

export function PersonalizedCoinBanner() {
  const navigate = useMotionNavigate();
  return (
    <section className="home-coin mx-4 mt-4 overflow-hidden rounded-[22px] border border-[#e7dcc7] bg-[#fffcf5] shadow-[0_7px_22px_rgba(68,47,17,0.09)]" aria-label="Personalized coins">
      <div className="grid min-h-[220px] grid-cols-[1.1fr_0.9fr] sm:min-h-[245px]">
        <div className="flex flex-col items-start justify-center px-4 py-5 sm:px-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-800">{HOME_COIN_PROMO.eyebrow}</p>
          <h2 className="mt-2 font-display text-[25px] leading-[1.08] text-ink-900 sm:text-[30px]">{HOME_COIN_PROMO.headline}</h2>
          <p className="mt-2 max-w-[28rem] text-[12px] leading-[1.45] text-muted-500 sm:text-[14px]">{HOME_COIN_PROMO.body}</p>
          <button onClick={() => navigate(HOME_COIN_PROMO.ctaTo)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#edc978] px-4 py-2.5 text-[13px] font-medium text-[#132019] shadow-sm transition hover:brightness-105">
            {HOME_COIN_PROMO.cta} <ArrowRight size={16} />
          </button>
        </div>
        <div className="relative min-h-full overflow-hidden">
          <LoadingImage src={HOME_COIN_PROMO.image} alt="An engraved gold coin in a keepsake gift box" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#fffcf5] to-transparent" />
        </div>
      </div>
    </section>
  );
}
