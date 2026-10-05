import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ArrowRight } from "lucide-react";

import { HOME_WORLDS } from "../../data/homeData";

/** Four photographic entry points into the existing product routes. */
export function QuickActions() {
  const navigate = useMotionNavigate();

  return (
    <section className="home-worlds mx-4 mt-5" aria-labelledby="worlds-heading">
      <div className="mb-3 flex items-end justify-between gap-3 px-1">
        <div>
          <h2 id="worlds-heading" className="font-display text-[25px] leading-tight text-ink-900 sm:text-[29px]">
            Explore Our Four Worlds
          </h2>
          <p className="mt-1 text-[13px] text-muted-500">Different needs. A more meaningful tomorrow.</p>
        </div>
        <button onClick={() => navigate("/buy")} className="mb-1 flex shrink-0 items-center gap-1 text-[13px] font-medium text-amber-800">
          See all <ArrowRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
        {HOME_WORLDS.map((world) => (
          <button
            key={world.id}
            onClick={() => navigate(world.to, world.navState ? { state: world.navState } : undefined)}
            className="group overflow-hidden rounded-[18px] bg-white text-left shadow-[0_5px_18px_rgba(63,43,15,0.08)] transition hover:-translate-y-0.5 hover:shadow-md"
            aria-label={`${world.title}: ${world.description}`}
          >
            <div className="relative aspect-square overflow-hidden bg-cream-200">
              <LoadingImage src={world.image} alt={world.imageAlt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
              <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#e8c46e] bg-[#011a0f] text-[#f3d284] shadow-lg">
                <ArrowRight size={16} />
              </span>
            </div>
            <div className="px-2 pb-3 pt-2 sm:px-3">
              <h3 className="whitespace-nowrap font-display text-[11px] leading-tight text-ink-900">{world.title}</h3>
              <p className="mt-1 text-[9px] leading-[1.3] text-muted-500 sm:text-[12px] sm:leading-[1.35]">{world.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
