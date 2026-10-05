import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ArrowRight } from "lucide-react";

import { HOME_SAVINGS } from "../../data/homeData";

export function SavingsBanner() {
  const navigate = useMotionNavigate();
  return (
    <section className="home-savings mx-4 mb-5 mt-4" aria-label="Savings and future">
      <button onClick={() => navigate(HOME_SAVINGS.ctaTo)} className="group relative flex min-h-[145px] w-full overflow-hidden rounded-[22px] bg-[#011a0f] text-left text-[#fffcf5] shadow-[0_10px_25px_rgba(1,26,15,0.16)] sm:min-h-[165px]">
        <LoadingImage src={HOME_SAVINGS.image} alt="Gold savings growing over time" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.02]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#011a0f]/95 via-[#011a0f]/75 to-[#011a0f]/5" />
        <div className="relative z-10 flex max-w-[75%] flex-col justify-center px-5 py-5 sm:px-7">
          <h2 className="font-display text-[23px] leading-[1.08] sm:text-[29px]">{HOME_SAVINGS.headline}</h2>
          <p className="mt-2 text-[13px] text-[#f7f2e8]/85 sm:text-[15px]">{HOME_SAVINGS.body}</p>
          <span className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-[#c7a45a] px-3.5 py-2 text-[12px] sm:text-[13px]">{HOME_SAVINGS.cta} <ArrowRight size={15} className="text-[#e8d29a]" /></span>
        </div>
      </button>
    </section>
  );
}
