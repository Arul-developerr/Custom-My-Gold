import { LoadingImage } from '../components/loading/LoadingImage';
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useState } from "react";

import { Bell, ChevronRight } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader } from "../components/ui/SectionHeader";
import { PriceChart } from "../components/charts/PriceChart";
import { MOCK_GOLD_PRICES, formatCurrency } from "../data/goldData";
import type { GoldPurity } from "../types";

const PURITIES: GoldPurity[] = ["24K", "22K", "18K"];
const RANGES = ["1W", "1M", "3M", "6M", "1Y", "All"];

export function Prices() {
  const navigate = useMotionNavigate();
  const [purity, setPurity] = useState<GoldPurity>("24K");
  const [range, setRange] = useState("1W");

  return (
    <PageLayout eyebrow={undefined}>
      <SectionHeader
        title="Gold Prices"
        subtitle="Stay updated with live gold rates."
        tagline={"Knowledge Today.\nA Brighter Tomorrow."}
      />

      <div data-motion-segmented className="mb-5 flex rounded-full bg-cream-200 p-1">
        {PURITIES.map((p) => (
          <button
            key={p}
            aria-pressed={purity === p}
            onClick={() => setPurity(p)}
            className={`flex-1 rounded-full py-2.5 text-[13px] font-semibold transition ${
              purity === p ? "bg-forest-800 text-cream-100" : "text-ink-700"
            }`}
          >
            {p} Gold
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-line-200 bg-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[12px] text-muted-500">Current Price ({purity} Gold)</div>
            <div data-motion-value className="mt-1 text-[26px] font-semibold text-ink-900">
              {formatCurrency(MOCK_GOLD_PRICES[purity])}
              <span className="text-[13px] font-normal text-muted-500"> /gram</span>
            </div>
            <div className="mt-1 text-[13px] font-medium text-success-text">
              ▲ {MOCK_GOLD_PRICES.changePercent}% Today ({formatCurrency(MOCK_GOLD_PRICES.changeAbsolute)})
            </div>
          </div>
          <div className="text-right text-[11px] text-muted-500">
            Last Updated
            <br />
            {MOCK_GOLD_PRICES.lastUpdated}
          </div>
        </div>

        <div className="mt-4">
          <PriceChart data={MOCK_GOLD_PRICES.history} showAxis color="#123626" />
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`shrink-0 rounded-full px-4 py-2 text-[12px] font-semibold transition ${
                range === r ? "bg-forest-800 text-cream-100" : "bg-cream-200 text-ink-700"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={() => navigate("/prices")}
        className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-cream-200 p-4 text-left"
      >
        <div className="text-gold-600">📊</div>
        <div className="flex-1">
          <div className="text-[14px] font-semibold text-ink-900">Price Trend</div>
          <div className="text-[12px] text-muted-500">Track historical gold prices.</div>
        </div>
        <ChevronRight size={16} className="text-muted-400" />
      </button>

      <h2 className="mb-3 mt-6 font-display text-[18px] text-forest-800">Gold Price Across Purities</h2>
      <div className="grid grid-cols-3 gap-2.5">
        {PURITIES.map((p) => (
          <div key={p} className="rounded-2xl border border-line-200 bg-white p-3 text-center">
            <div className="mx-auto mb-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-gold-300/30 text-[11px] font-bold text-gold-600">
              {p.replace("K", "")}
            </div>
            <div data-motion-value className="text-[15px] font-semibold text-ink-900">{formatCurrency(MOCK_GOLD_PRICES[p])}</div>
            <div className="text-[11px] text-muted-500">/gram</div>
            <div className="mt-0.5 text-[11px] font-medium text-success-text">
              ▲ {MOCK_GOLD_PRICES.changePercent}%
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/profile")}
        className="mt-4 flex w-full items-center gap-3 rounded-2xl bg-cream-200 p-4 text-left"
      >
        <Bell size={20} className="text-gold-600" />
        <div className="flex-1">
          <div className="text-[14px] font-semibold text-ink-900">Get Price Alerts</div>
          <div className="text-[12px] text-muted-500">Be notified about price changes.</div>
        </div>
        <ChevronRight size={16} className="text-muted-400" />
      </button>

      <div className="mt-6 overflow-hidden rounded-2xl bg-forest-800 text-cream-100">
        <div className="relative flex min-h-[160px]">
          {/* Text content */}
          <div className="relative z-10 flex flex-1 flex-col justify-center py-5 pl-5 pr-2">
            <h2 className="font-display text-[19px] leading-tight">
              Gold today.
              <br />
              A brighter tomorrow.
            </h2>
            <p className="mt-1 text-[13px] text-cream-200/85">Track. Plan. Grow.</p>
            <button
              onClick={() => navigate("/buy")}
              className="mt-4 w-fit rounded-full border border-gold-400/50 px-4 py-2 text-[13px] font-medium transition hover:bg-cream-100/10"
            >
              Start Investing →
            </button>
          </div>
          {/* Gold bars artwork */}
          <div className="relative w-[42%] shrink-0">
            <LoadingImage
              src="/home/hero-gold.jpg"
              alt="Gold bars and coins"
              className="absolute inset-0 h-full w-full object-cover object-center"
              draggable={false}
            />
            <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-forest-800 to-transparent" />
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
