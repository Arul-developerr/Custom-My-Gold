import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useMemo, useState } from "react";

import { ChevronRight, Package } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { SectionHeader } from "../components/ui/SectionHeader";
import { StatusBadge } from "../components/feedback/StatusBadge";
import { useApp } from "../context/AppContext";
import { formatCurrency } from "../data/goldData";
import { BrandMark } from "../components/ui/Logo";
import type { OrderStatus } from "../types";

const TABS: { key: "All" | OrderStatus; label: string }[] = [
  { key: "All", label: "All Orders" },
  { key: "Processing", label: "Ongoing" },
  { key: "Delivered", label: "Delivered" },
  { key: "Cancelled", label: "Cancelled" },
];

export function Orders() {
  const navigate = useMotionNavigate();
  const { orders } = useApp();
  const [tab, setTab] = useState<"All" | OrderStatus>("All");

  const filtered = useMemo(() => {
    if (tab === "All") return orders;
    return orders.filter((o) => o.status === tab);
  }, [orders, tab]);

  return (
    <PageLayout>
      <SectionHeader
        title="My Orders"
        subtitle="Track your purchases and deliveries."
        tagline={"Every Purchase\nBuilds a Brighter\nTomorrow."}
      />

      <div className="mb-4 flex gap-2 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`shrink-0 rounded-full px-4 py-2.5 text-[13px] font-semibold transition ${
              tab === t.key ? "bg-forest-800 text-cream-100" : "bg-cream-200 text-ink-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-line-200 py-12 text-center">
          <Package size={32} className="mb-3 text-muted-400" />
          <p className="text-[14px] font-semibold text-ink-900">No orders here yet</p>
          <p className="mt-1 max-w-[220px] text-[13px] text-muted-500">
            Your {tab !== "All" ? tab.toLowerCase() : ""} orders will show up here once you make a transaction.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <button
              key={order.id}
              onClick={() => navigate(`/orders/${order.id.replace("#", "")}`)}
              className="flex w-full items-center gap-3 rounded-2xl border border-line-200 bg-white p-3.5 text-left"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-300/25">
                <BrandMark size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-[13px] font-semibold text-ink-900">Order ID {order.id}</div>
                <div className="text-[12px] text-muted-500">
                  {order.productType === 'personalized-coin' ? 'Personalized Coin · ' : ''}{order.purity} Gold | {order.grams.toFixed(2)} g
                </div>
                <div className="text-[11px] text-muted-400">{order.date}</div>
                <div className="text-[12px] font-medium text-ink-700">{formatCurrency(order.amount)}</div>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-2">
                <StatusBadge status={order.status} />
                <ChevronRight size={16} className="text-muted-400" />
              </div>
            </button>
          ))}
        </div>
      )}

      <button
        onClick={() => navigate("/help")}
        className="mt-5 flex w-full items-center gap-3 rounded-2xl bg-cream-200 p-4 text-left"
      >
        <Package size={20} className="text-forest-800" />
        <div className="flex-1">
          <div className="text-[14px] font-semibold text-ink-900">Need help with an order?</div>
          <div className="text-[12px] text-muted-500">Get support for your purchases.</div>
        </div>
        <ChevronRight size={16} className="text-muted-400" />
      </button>

      <div className="mt-5 rounded-2xl bg-forest-800 p-6 text-cream-100">
        <h2 className="font-display text-[19px] leading-tight">
          Small Steps.
          <br />
          <span className="text-gold-400">Big Possibilities.</span>
        </h2>
        <p className="mt-1 text-[13px] text-cream-200/85">Keep investing. Grow your future.</p>
      </div>
    </PageLayout>
  );
}
