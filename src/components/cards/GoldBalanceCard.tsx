import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ChevronRight } from "lucide-react";

import { formatCurrency } from "../../data/goldData";

interface GoldBalanceCardProps {
  balanceGrams: number;
  valueRupees: number;
  pricePerGram: number;
  changePercent: number;
  changeAbsolute: number;
}

export function GoldBalanceCard({
  balanceGrams,
  valueRupees,
  pricePerGram,
  changePercent,
  changeAbsolute,
}: GoldBalanceCardProps) {
  const navigate = useMotionNavigate();
  return (
    <button
      data-motion-card
      onClick={() => navigate("/prices")}
      className="w-full rounded-2xl border border-line-200 bg-white p-4 text-left"
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[12px] text-muted-500">Your Gold Balance</div>
          <div data-motion-value className="mt-1 text-[26px] font-semibold text-ink-900">
            {balanceGrams.toFixed(2)} g
          </div>
          <div data-motion-value className="text-[13px] text-muted-500">{formatCurrency(valueRupees)}</div>
        </div>
        <div className="h-px w-px" />
        <div className="text-right">
          <div className="text-[12px] text-muted-500">Today's Gold Price</div>
          <div data-motion-value className="mt-1 text-[18px] font-semibold text-ink-900">
            {formatCurrency(pricePerGram)}<span className="text-[13px] font-normal text-muted-500">/gram</span>
          </div>
          <div className="flex items-center justify-end gap-1 text-[13px] font-medium text-success-text">
            ▲ {changePercent}% ({formatCurrency(changeAbsolute)})
          </div>
        </div>
        <ChevronRight size={18} className="text-muted-400" />
      </div>
    </button>
  );
}
