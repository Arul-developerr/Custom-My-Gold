import { LoadingImage } from '../components/loading/LoadingImage';
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useMemo, useState } from "react";

import { Zap, ShieldCheck, Wallet, Clock, ArrowRight, Info } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { TabSelector } from "../components/forms/TabSelector";
import { PriceChart } from "../components/charts/PriceChart";
import { PrimaryButton } from "../components/ui/Button";
import { useApp } from "../context/AppContext";
import { SELL_PRICE_24K, formatCurrency, MOCK_GOLD_PRICES, gramsForAmount } from "../data/goldData";

export function SellGold() {
  const navigate = useMotionNavigate();
  const { balanceGrams, sellGold } = useApp();
  const [mode, setMode] = useState<"weight" | "amount">("weight");
  const [weightInput, setWeightInput] = useState(Math.min(1, balanceGrams).toFixed(2));
  const [amountInput, setAmountInput] = useState("");
  const [error, setError] = useState("");

  const grams = useMemo(() => {
    if (mode === "weight") return Number(weightInput) || 0;
    return gramsForAmount(Number(amountInput) || 0, SELL_PRICE_24K);
  }, [mode, weightInput, amountInput]);

  const receiveAmount = Math.round(grams * SELL_PRICE_24K);

  function handleSliderChange(value: number) {
    setWeightInput(value.toFixed(2));
  }

  function handleSellAll() {
    setMode("weight");
    setWeightInput(balanceGrams.toFixed(2));
  }

  function handleClearInput() {
    if (mode === "weight") setWeightInput("");
    else setAmountInput("");
  }

  function handleContinue() {
    if (grams <= 0) {
      setError("Enter a weight greater than 0g.");
      return;
    }
    if (grams > balanceGrams) {
      setError(`You only have ${balanceGrams.toFixed(2)} g available to sell.`);
      return;
    }
    setError("");
    sellGold(grams, SELL_PRICE_24K);
    navigate("/orders");
  }

  return (
    <PageLayout backTo="/home" backLabel="Back" noPadding>
      {/* ── Hero section ── */}
      <div className="relative overflow-hidden bg-cream-100 px-5">
        <div className="flex items-start justify-between">
          {/* Title + subtitle */}
          <div className="pt-1 pb-3">
            <h1 className="font-display text-[32px] leading-tight text-forest-800">
              Sell Gold
            </h1>
            <p className="mt-1 text-[14px] text-muted-500">
              Turn your gold into value, anytime.
            </p>
          </div>
          {/* Right artwork + tagline */}
          <div className="relative -mr-2 w-[140px] shrink-0">
            <LoadingImage
              src="/home/hero-gold.jpg"
              alt="Gold coins"
              className="h-[110px] w-full rounded-bl-3xl object-cover object-center"
              draggable={false}
            />
            <div className="absolute top-2 right-2 text-right font-display text-[10px] italic leading-snug text-gold-500">
              Your Goals.<br />Our Support.
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex gap-4 pb-4 text-center">
          <div className="flex-1">
            <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-full border border-line-200 bg-white">
              <Zap size={18} className="text-forest-800" />
            </div>
            <div className="text-[10px] leading-tight text-muted-500">Instant<br/>Process</div>
          </div>
          <div className="flex-1">
            <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-full border border-line-200 bg-white">
              <ShieldCheck size={18} className="text-forest-800" />
            </div>
            <div className="text-[10px] leading-tight text-muted-500">Secure<br/>Transactions</div>
          </div>
          <div className="flex-1">
            <div className="mx-auto mb-1.5 flex h-10 w-10 items-center justify-center rounded-full border border-line-200 bg-white">
              <Wallet size={18} className="text-forest-800" />
            </div>
            <div className="text-[10px] leading-tight text-muted-500">Direct to<br/>Bank Account</div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="px-5">
        {/* Current Selling Price card */}
        <div className="mt-4 rounded-2xl border border-line-200 bg-white p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-1 text-[12px] text-muted-500">
                Current Selling Price (24K Gold)
                <Info size={12} className="text-muted-400" />
              </div>
              <div data-motion-value className="mt-1 text-[24px] font-bold text-ink-900">
                {formatCurrency(SELL_PRICE_24K)}
                <span className="text-[14px] font-normal text-muted-500"> / gram</span>
              </div>
              <div className="mt-0.5 text-[13px] font-medium text-error-text">
                ▼ -0.8% Today ({formatCurrency(56)})
              </div>
            </div>
            <button
              onClick={() => navigate("/prices")}
              className="flex items-center gap-1 text-[11px] font-medium text-forest-800"
            >
              View Price Trend <ArrowRight size={12} />
            </button>
          </div>
          <div className="mt-3">
            <PriceChart data={MOCK_GOLD_PRICES.history} height={70} color="#123626" />
          </div>
        </div>

        {/* Your Gold Balance card */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-line-200 bg-cream-200/60 p-4">
          {/* Balance side */}
          <div className="flex flex-1 items-center gap-3">
            <LoadingImage
              src="/home/gold-bars.jpg"
              alt="Gold"
              className="h-11 w-11 shrink-0 rounded-xl object-cover"
              draggable={false}
            />
            <div>
              <div className="text-[11px] text-muted-500">Your Gold Balance</div>
              <div data-motion-value className="text-[22px] font-bold text-ink-900">{balanceGrams.toFixed(2)} g</div>
              <div className="text-[12px] text-muted-500">
                ({formatCurrency(Math.round(balanceGrams * SELL_PRICE_24K))})
              </div>
            </div>
          </div>
          {/* Divider */}
          <div className="h-12 w-px bg-line-200" />
          {/* Info side */}
          <div className="flex-1 pl-1 text-[11px] leading-relaxed text-muted-500">
            Liquidate a part or all of your holdings, whenever you need.
          </div>
        </div>

        {/* How much section */}
        <div className="mt-6 flex items-center justify-between">
          <h2 className="font-display text-[17px] font-semibold text-ink-900">
            How much gold do you want to sell?
          </h2>
          <button onClick={handleSellAll} className="text-[13px] font-semibold text-forest-800">
            Sell All
          </button>
        </div>

        {/* Tab selector */}
        <div className="mt-3">
          <TabSelector
            options={[
              { value: "weight", label: "By Weight (g)" },
              { value: "amount", label: "By Amount (₹)" },
            ]}
            value={mode}
            onChange={(v) => setMode(v as "weight" | "amount")}
          />
        </div>

        {/* Input area */}
        {mode === "weight" ? (
          <>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-line-200 bg-white px-4 py-3.5">
              <div className="flex-1">
                <div className="text-[11px] text-muted-500">Enter weight (grams)</div>
                <input
                  value={weightInput}
                  onChange={(e) => setWeightInput(e.target.value.replace(/[^\d.]/g, ""))}
                  inputMode="decimal"
                  className="w-full bg-transparent text-[20px] font-bold text-ink-900 focus:outline-none"
                />
              </div>
              <button
                onClick={handleClearInput}
                className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-200 text-muted-400"
                aria-label="Clear input"
              >
                ✕
              </button>
              <div className="ml-3 text-right text-[12px] text-muted-500">
                Available: {balanceGrams.toFixed(2)} g
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={balanceGrams || 1}
              step={0.01}
              value={Math.min(Number(weightInput) || 0, balanceGrams)}
              onChange={(e) => handleSliderChange(Number(e.target.value))}
              className="mt-3 mb-1 w-full accent-forest-800"
            />
            <div className="mb-4 flex justify-between text-[11px] text-muted-500">
              <span>0 g</span>
              <span>{(balanceGrams / 2).toFixed(2)} g</span>
              <span>{balanceGrams.toFixed(2)} g</span>
            </div>
          </>
        ) : (
          <input
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value.replace(/[^\d]/g, ""))}
            inputMode="numeric"
            placeholder="Enter amount you want to receive"
            className="mt-4 mb-4 w-full rounded-xl border border-line-200 bg-white px-4 py-3.5 text-[15px] focus:border-forest-700 focus:outline-none"
          />
        )}

        {/* You will receive card */}
        <div className="flex items-center gap-3 rounded-2xl border border-line-200 bg-cream-200/50 p-4">
          <LoadingImage
            src="/home/gold-bars.jpg"
            alt=""
            className="h-10 w-10 shrink-0 rounded-lg object-cover"
            draggable={false}
            aria-hidden="true"
          />
          <div className="flex-1">
            <div className="text-[12px] text-muted-500">You will receive (approx.)</div>
            <div data-motion-value className="text-[22px] font-bold text-ink-900">{formatCurrency(receiveAmount)}</div>
          </div>
          <div className="max-w-[140px] text-right text-[11px] leading-relaxed text-muted-500">
            Amount will be credited directly to your linked bank account.
          </div>
        </div>

        {error && <p className="mt-3 text-[13px] text-error-text">{error}</p>}

        {/* Quick & Easy */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-gold-300/15 p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold-300/30">
            <Clock size={18} className="text-gold-600" />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-ink-900">Quick & Easy</div>
            <div className="text-[12px] text-muted-500">Most transactions are completed within minutes.</div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-5 mb-2">
          <PrimaryButton onClick={handleContinue}>
            Continue
          </PrimaryButton>
        </div>
        <p className="mb-6 flex items-center justify-center gap-1.5 text-center text-[12px] text-muted-500">
          <ShieldCheck size={13} className="text-muted-400" />
          Your transactions are 100% secure and insured.
        </p>
      </div>
    </PageLayout>
  );
}
