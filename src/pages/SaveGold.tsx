import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useState } from "react";

import { Calendar, TrendingUp, ShieldCheck, Target, RefreshCcw } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { PrimaryButton } from "../components/ui/Button";
import { useApp } from "../context/AppContext";
import { formatCurrency, gramsForAmount, MOCK_GOLD_PRICES } from "../data/goldData";
import type { SavingsFrequency } from "../types";

const PLANS: { key: SavingsFrequency; title: string; description: string; amount: number; cadence: string }[] = [
  { key: "daily", title: "Daily Savings", description: "A small step every day.", amount: 10, cadence: "/ day" },
  { key: "weekly", title: "Weekly Savings", description: "Build steadily, week by week.", amount: 100, cadence: "/ week" },
  { key: "monthly", title: "Monthly Savings", description: "A smarter way to save.", amount: 500, cadence: "/ month" },
];

export function SaveGold() {
  const navigate = useMotionNavigate();
  const { balanceGrams, setSavingsPlan } = useApp();
  const [selected, setSelected] = useState<SavingsFrequency>("monthly");
  const [customAmount, setCustomAmount] = useState("");
  const [autoSave, setAutoSave] = useState(true);

  const price = MOCK_GOLD_PRICES["24K"];
  const activePlan = PLANS.find((p) => p.key === selected);
  const amount = selected === "custom" ? Number(customAmount) || 0 : activePlan?.amount || 0;

  function handleStart() {
    setSavingsPlan({ frequency: selected, amount, autoSave, active: true });
    navigate("/home");
  }

  return (
    <PageLayout>
      <div className="mb-1 flex items-start justify-between">
        <h1 className="font-display text-[30px] leading-tight text-forest-800">Save Gold</h1>
        <div className="pt-1 text-right font-display text-[12px] italic leading-snug text-gold-600 max-w-[110px]">
          Discipline Today.
          <br />A Brighter Tomorrow.
        </div>
      </div>
      <p className="mb-4 text-[14px] text-muted-500">
        Start small. Build big. Turn your savings into gold and secure a brighter tomorrow.
      </p>

      <div className="mb-5 flex gap-4 text-center">
        <div className="flex-1">
          <Calendar size={20} className="mx-auto mb-1 text-forest-800" />
          <div className="text-[11px] text-muted-500">Flexible Plans</div>
        </div>
        <div className="flex-1">
          <TrendingUp size={20} className="mx-auto mb-1 text-forest-800" />
          <div className="text-[11px] text-muted-500">Grow Wealth</div>
        </div>
        <div className="flex-1">
          <ShieldCheck size={20} className="mx-auto mb-1 text-forest-800" />
          <div className="text-[11px] text-muted-500">Safe & Transparent</div>
        </div>
      </div>

      <div className="mb-6 flex items-center gap-3 rounded-2xl bg-cream-200 p-4">
        <div className="flex-1">
          <div className="text-[12px] text-muted-500">Your Gold Balance</div>
          <div data-motion-value className="text-[22px] font-semibold text-ink-900">{balanceGrams.toFixed(2)} g</div>
          <div data-motion-value className="text-[12px] text-muted-500">{formatCurrency(Math.round(balanceGrams * price))}</div>
        </div>
        <div className="w-px self-stretch bg-line-200" />
        <div className="flex-1 pl-1 text-[12px] text-muted-500">Every gram brings you closer to your goals.</div>
      </div>

      <h2 className="mb-1 font-display text-[18px] text-forest-800">Choose a Savings Plan</h2>
      <p className="mb-3 text-[13px] text-muted-500">Save at your convenience. You can pause or modify anytime.</p>

      <div className="space-y-3">
        {PLANS.map((plan) => {
          const grams = gramsForAmount(plan.amount, price);
          const isActive = selected === plan.key;
          return (
            <button
              key={plan.key}
              onClick={() => {
                setSelected(plan.key);
                setCustomAmount("");
              }}
              className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${isActive ? "border-forest-800 bg-forest-800/5" : "border-line-200 bg-white"
                }`}
            >
              <div className="flex items-center gap-3">
                <Calendar size={18} className="text-forest-800" />
                <div>
                  <div className="text-[14px] font-semibold text-ink-900">{plan.title}</div>
                  <div className="text-[12px] text-muted-500">{plan.description}</div>
                </div>
              </div>
              <div className="text-right">
                <div data-motion-value className="text-[14px] font-semibold text-ink-900">
                  {formatCurrency(plan.amount)} <span className="text-[11px] font-normal text-muted-500">{plan.cadence}</span>
                </div>
                <div className="text-[11px] text-muted-500">≈ {grams.toFixed(4)} g</div>
              </div>
              <span
                className={`ml-3 h-4 w-4 shrink-0 rounded-full border-2 ${isActive ? "border-forest-800 bg-forest-800" : "border-line-200"
                  }`}
              />
            </button>
          );
        })}

        <button
          onClick={() => setSelected("custom")}
          className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${selected === "custom" ? "border-forest-800 bg-forest-800/5" : "border-line-200 bg-white"
            }`}
        >
          <div className="flex items-center gap-3">
            <Target size={18} className="text-forest-800" />
            <div>
              <div className="text-[14px] font-semibold text-ink-900">Custom Amount</div>
              <div className="text-[12px] text-muted-500">Set your own amount.</div>
            </div>
          </div>
          <span
            className={`h-4 w-4 shrink-0 rounded-full border-2 ${selected === "custom" ? "border-forest-800 bg-forest-800" : "border-line-200"
              }`}
          />
        </button>

        {selected === "custom" && (
          <input
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value.replace(/[^\d]/g, ""))}
            inputMode="numeric"
            placeholder="Enter amount"
            className="w-full rounded-xl border border-line-200 bg-white px-4 py-3.5 text-[15px] focus:border-forest-700 focus:outline-none"
          />
        )}
      </div>

      <button
        onClick={() => navigate("/help")}
        className="my-5 flex w-full items-center gap-3 rounded-2xl bg-gold-300/20 p-4 text-left"
      >
        <Target size={20} className="shrink-0 text-gold-600" />
        <div>
          <div className="text-[13px] font-semibold text-ink-900">Your Goals, Our Support</div>
          <div className="text-[12px] text-muted-500">
            Whether it's a festival, a wedding, or a better future — your gold savings can help you reach it.
          </div>
        </div>
      </button>

      <div className="mb-6 flex items-center justify-between rounded-2xl border border-line-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <RefreshCcw size={18} className="text-forest-800" />
          <div>
            <div className="text-[14px] font-semibold text-ink-900">Automate My Savings</div>
            <div className="text-[12px] text-muted-500">Set up auto-debit and never miss a savings step.</div>
          </div>
        </div>
        <button
          onClick={() => setAutoSave((v) => !v)}
          className={`h-7 w-12 shrink-0 rounded-full p-1 transition ${autoSave ? "bg-forest-800" : "bg-line-200"}`}
          aria-pressed={autoSave}
          aria-label="Toggle automate my savings"
        >
          <span
            className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${autoSave ? "translate-x-5" : "translate-x-0"
              }`}
          />
        </button>
      </div>

      <PrimaryButton onClick={handleStart} disabled={amount <= 0}>
        Start Saving
      </PrimaryButton>
    </PageLayout>
  );
}
