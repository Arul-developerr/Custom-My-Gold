import { LoadingImage } from '../components/loading/LoadingImage';
import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useId, useRef, useState } from "react";
import { SharedTabIndicator } from "../components/motion/SharedTabIndicator";

import { ArrowRight, ArrowRightLeft, BarChart3, Coins, Info, Leaf, ShieldCheck, X } from "lucide-react";
import { PageLayout } from "../components/layout/PageLayout";
import { MobileHeader } from "../components/home/MobileHeader";
import { LiveGoldPrice } from "../components/home/LiveGoldPrice";
import { PriceChart } from "../components/charts/PriceChart";
import { InvestmentOptions } from "../components/invest/InvestmentOptions";
import { TrustFeatures } from "../components/invest/TrustFeatures";
import { getInvestmentChart, getInvestmentQuote, INVESTMENT_AMOUNT_PRESETS, INVESTMENT_WEIGHT_PRESETS, INVESTMENT_RANGES, type InvestmentMetal, type PurchaseMode } from "../data/investmentData";
import { calculatePurchase, formatPurchaseAmount, formatPurchaseWeight } from "../utils/purchaseCalculation";
import { useApp } from "../context/AppContext";
import "../components/home/home.css";
import "../components/invest/invest.css";

export function BuyGold() {
  const navigate = useMotionNavigate();
  const { beginDigitalCheckout } = useApp();
  const [metal, setMetal] = useState<InvestmentMetal>("gold");
  const [mode, setMode] = useState<PurchaseMode>("amount");
  const [input, setInput] = useState("1000");
  const [range, setRange] = useState("1D");
  const chartTabsId = useId();
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const silverDialog = useRef<HTMLDialogElement>(null);
  const quote = getInvestmentQuote(metal);
  const calculation = calculatePurchase(input, mode, quote.pricePerGram);
  const name = metal === "gold" ? "Gold" : "Silver";
  const chart = getInvestmentChart(quote.pricePerGram, range);

  function changeMode(next: PurchaseMode) {
    if (next === mode) return;
    setInput(calculation.valid ? (next === "weight" ? calculation.grams.toFixed(4) : calculation.amount.toFixed(2)) : "");
    setMode(next);
    setError("");
  }

  function handlePurchase() {
    if (!calculation.valid) {
      setError("Enter a valid value of at least ₹1 and 0.0001 g to continue.");
      return;
    }
    if (metal === "silver") { silverDialog.current?.showModal(); return; }
    if (submitting.current) return;
    submitting.current = true;
    beginDigitalCheckout(calculation.amount, Number(calculation.grams.toFixed(4)), quote.pricePerGram);
    navigate('/checkout/payment');
  }

  return (
    <div className="home-design invest-design">
      <PageLayout customHeader={<MobileHeader />} noPadding>
        <LiveGoldPrice />
        <section className="invest-hero" aria-labelledby="invest-heading">
          <LoadingImage className="invest-hero-image" src="/invest/buy-gold-hero.jpg" alt="Fine gold bars on emerald marble" aria-hidden={metal !== "gold"} style={{ opacity: metal === "gold" ? 1 : 0 }} fetchPriority="high" />
          <LoadingImage className="invest-hero-image" src="/invest/buy-silver-hero.jpg" alt="Fine silver bars on emerald marble" aria-hidden={metal !== "silver"} style={{ opacity: metal === "silver" ? 1 : 0 }} decoding="async" />
          <div className="invest-hero-content">
            <p className="invest-eyebrow">INVEST SMARTER</p>
            <h1 id="invest-heading">Buy {name}</h1>
            <p className="invest-hero-copy">Invest in {metal}.<br />Build something that lasts.</p>
            <div className="invest-hero-benefits">{[{ icon: Leaf, text: <>Grow<br />Wealth</> }, { icon: ShieldCheck, text: <>Safe<br />&amp; Secure</> }, { icon: BarChart3, text: <>Trusted<br />Investment</> }].map(({ icon: Icon, text }, index) => <div key={index}><span><Icon size={17} /></span><p>{text}</p></div>)}</div>
          </div>
        </section>

        <div className="invest-body">
          <div data-motion-segmented className="invest-metal-selector" role="group" aria-label="Select investment metal">
            {(["gold", "silver"] as const).map(value => <button key={value} aria-pressed={metal === value} onClick={() => { setMetal(value); setError(""); }}>
              {value === "gold" ? <LoadingImage src="/home/gold-bars.jpg" alt="" /> : <Coins className="invest-silver-icon" aria-hidden="true" />}
              <span><strong>{value === "gold" ? "Gold" : "Silver"}</strong><small>{value === "gold" ? "Pure. Timeless. Valuable." : "A smart alternative."}</small></span>
            </button>)}
          </div>

          <section className="invest-price-card" aria-label={`${name} reference price`}>
            <div className="invest-current-price">
              {quote.image ? <LoadingImage src={quote.image} alt="" /> : <Coins aria-hidden="true" />}
              <div><p>{quote.label}</p><strong>{quote.price}<small>/g</small></strong><span>▲ {quote.change} <small>(Today)</small></span></div>
            </div>
            <div className="invest-price-chart"><PriceChart data={chart} height={37} color="#2e8b57" /><div className="motion-invest-periods" role="group" aria-label="Illustrative chart time range">{INVESTMENT_RANGES.map(value => <button key={value} aria-pressed={range === value} onClick={() => setRange(value)}>{range === value && <SharedTabIndicator group={chartTabsId} />}<span>{value}</span></button>)}</div></div>
            <div className="invest-price-status"><span><i />Reference Price</span><p>Demo quote</p><small title="Rates and chart are static demo data, not a real-time market feed."><Info size={12} />Illustrative chart</small></div>
          </section>

          <section className="invest-calculator" aria-label={`${name} purchase calculator`}>
            <div data-motion-segmented className="invest-mode-toggle" role="group" aria-label="Calculate by amount or weight">
              {(["amount", "weight"] as const).map(value => <button key={value} onClick={() => changeMode(value)} aria-pressed={mode === value}>{value === "amount" ? "Amount (₹)" : "Weight (g)"}</button>)}
            </div>
            <h2 className="invest-form-heading">Quick Select {mode === "amount" ? "Amount" : "Weight"}</h2>
            <div className="invest-presets" style={{ gridTemplateColumns: `repeat(${mode === "amount" ? 5 : 4}, minmax(0, 1fr))` }}>
              {(mode === "amount" ? INVESTMENT_AMOUNT_PRESETS : INVESTMENT_WEIGHT_PRESETS).map(value => <button key={value} aria-pressed={Number(input) === value} onClick={() => { setInput(String(value)); setError(""); }}>{mode === "amount" ? formatPurchaseAmount(value) : `${value} g`}</button>)}
            </div>
            <div className="invest-input-row">
              <div><label htmlFor="investment-input">Enter {mode === "amount" ? "Amount" : "Weight"}</label><div className="invest-input-field"><span>{mode === "amount" ? "₹" : "g"}</span><input id="investment-input" type="number" min={mode === "amount" ? "1" : "0.0001"} step={mode === "amount" ? "0.01" : "0.0001"} inputMode="decimal" value={input} onChange={event => { setInput(event.target.value); setError(""); }} aria-invalid={Boolean(error)} aria-describedby={error ? "investment-error" : undefined} /><button aria-label="Clear investment input" onClick={() => setInput("")}><X size={15} /></button></div></div>
              <div className="invest-preview"><Coins aria-hidden="true" /><p>You will get<strong>~ {formatPurchaseWeight(calculation.grams)} g</strong><small>{metal} (approx)</small></p></div>
            </div>
            {error && <p id="investment-error" className="invest-error" role="alert">{error}</p>}
            <div className="invest-summary">
              <div className="invest-summary-values"><div><p>YOU PAY</p><strong>{formatPurchaseAmount(calculation.amount)}</strong></div><span><ArrowRightLeft size={22} /></span><div><p>YOU GET</p><strong>{formatPurchaseWeight(calculation.grams)} g</strong><small>of {metal === "gold" ? "24K Gold" : "Silver"} (approx)</small></div></div>
              <button className="invest-gold-button" onClick={handlePurchase}>{metal === "gold" ? "Buy Gold Now" : "Continue with Silver"}<ArrowRight size={21} /></button>
            </div>
          </section>
          <InvestmentOptions />
          <TrustFeatures />
        </div>
      </PageLayout>
      <dialog ref={silverDialog} className="invest-dialog" aria-labelledby="silver-dialog-heading">
        <button className="invest-dialog-close" aria-label="Close silver details" onClick={() => silverDialog.current?.close()}><X size={20} /></button>
        <p className="invest-eyebrow">SILVER INVESTMENT</p><h2 id="silver-dialog-heading">Your silver estimate</h2>
        <p>{formatPurchaseAmount(calculation.amount)} ≈ {formatPurchaseWeight(calculation.grams)} g of silver.</p>
        <p>Silver purchases are not supported by the current gold wallet. Contact our team about silver availability.</p>
        <button className="invest-gold-button" onClick={() => navigate("/help/contact")}>Contact our team<ArrowRight size={16} /></button>
      </dialog>
    </div>
  );
}
