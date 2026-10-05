import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useLocation } from "react-router-dom";
import { Check, TrendingUp, Calendar, Gift, Share2, Copy } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "../components/ui/Button";
import { Logo } from "../components/ui/Logo";
import { useApp } from "../context/AppContext";
import { formatCurrency } from "../data/goldData";

export function PurchaseSuccess() {
  const navigate = useMotionNavigate();
  const location = useLocation();
  const { orders } = useApp();
  const orderId = (location.state as { orderId?: string } | null)?.orderId;
  const order = orders.find((o) => o.id === orderId) || orders[0];

  if (!order) {
    navigate("/home");
    return null;
  }

  return (
    <div className="app-shell min-h-screen px-5 pb-10 pt-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="scale-90 origin-left">
          <Logo size="sm" />
        </div>
      </div>

      <div className="flex flex-col items-center py-4 text-center animate-in">
        <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success-bg">
          <Check size={30} className="text-success-text" strokeWidth={3} />
        </div>
        <h1 className="font-display text-[26px] text-forest-800">Purchase Successful!</h1>
        <p className="mt-1 text-[14px] text-muted-500">You're one step closer to a brighter tomorrow.</p>
      </div>

      <div className="mt-4 rounded-2xl border border-line-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-line-200 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-[13px] text-muted-500">Order ID</span>
            <span className="text-[13px] font-semibold text-ink-900">{order.id}</span>
            <Copy size={13} className="text-muted-400" />
          </div>
          <span className="text-[12px] text-muted-500">{order.date}</span>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-[11px] text-muted-500">Amount Paid</div>
            <div className="text-[16px] font-semibold text-ink-900">{formatCurrency(order.amount)}</div>
          </div>
          <div>
            <div className="text-[11px] text-muted-500">Gold Purchased</div>
            <div className="text-[16px] font-semibold text-ink-900">{order.grams.toFixed(2)} g</div>
            <div className="text-[10px] text-muted-500">({order.purity} | 999 Purity)</div>
          </div>
          <div>
            <div className="text-[11px] text-muted-500">Price per gram</div>
            <div className="text-[16px] font-semibold text-ink-900">{formatCurrency(order.pricePerGram)}</div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-success-bg p-4">
        <TrendingUp size={20} className="text-success-text" />
        <div>
          <div className="text-[13px] font-semibold text-ink-900">Your gold has been added to your wallet.</div>
          <div className="text-[12px] text-muted-500">Keep investing. Grow your future.</div>
        </div>
      </div>

      <h2 className="mb-3 mt-6 font-display text-[17px] text-forest-800">What would you like to do next?</h2>
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => navigate("/orders")}
          className="rounded-2xl border border-line-200 bg-white p-4 text-left"
        >
          <TrendingUp size={18} className="mb-2 text-gold-600" />
          <div className="text-[13px] font-semibold text-ink-900">View My Gold</div>
          <div className="text-[11px] text-muted-500">Check your holdings</div>
        </button>
        <button
          onClick={() => navigate("/save")}
          className="rounded-2xl border border-line-200 bg-white p-4 text-left"
        >
          <Calendar size={18} className="mb-2 text-gold-600" />
          <div className="text-[13px] font-semibold text-ink-900">Set Up Auto-Savings</div>
          <div className="text-[11px] text-muted-500">Build wealth regularly</div>
        </button>
        <button
          onClick={() => navigate("/buy")}
          className="rounded-2xl border border-line-200 bg-white p-4 text-left"
        >
          <Gift size={18} className="mb-2 text-gold-600" />
          <div className="text-[13px] font-semibold text-ink-900">Gift Gold</div>
          <div className="text-[11px] text-muted-500">Make moments special</div>
        </button>
        <button className="rounded-2xl border border-line-200 bg-white p-4 text-left">
          <Share2 size={18} className="mb-2 text-gold-600" />
          <div className="text-[13px] font-semibold text-ink-900">Share</div>
          <div className="text-[11px] text-muted-500">Spread the word</div>
        </button>
      </div>

      <div className="mt-6 rounded-2xl bg-forest-800 p-6 text-center text-cream-100">
        <h2 className="font-display text-[19px]">
          Thank you for choosing <span className="text-gold-400">Make My Gold.</span>
        </h2>
        <p className="mt-1 text-[13px] text-cream-200/85">Together, we build a brighter tomorrow.</p>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <PrimaryButton onClick={() => navigate("/home")}>Back to Home</PrimaryButton>
        <SecondaryButton onClick={() => navigate("/buy")} icon={false}>
          Buy More Gold
        </SecondaryButton>
      </div>
    </div>
  );
}
