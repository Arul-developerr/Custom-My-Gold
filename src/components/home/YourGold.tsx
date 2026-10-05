import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ArrowRight, Coins, TrendingUp } from "lucide-react";

import { useDashboardData } from "../../hooks/useDashboardData";
import { formatCurrency } from "../../data/goldData";
import { PriceChart } from "../charts/PriceChart";

export function YourGold() {
  const navigate = useMotionNavigate();
  const { portfolio } = useDashboardData();
  const value = portfolio.value;
  const balanceGrams = portfolio.grams;
  const returnLabel = portfolio.invested > 0 ? `${portfolio.returnPercent > 0 ? "+" : ""}${portfolio.returnPercent.toFixed(2)}%` : "0%";
  return (
    <section className="home-portfolio" aria-labelledby="portfolio-heading">
      <div className="home-portfolio-heading">
        <span className="home-portfolio-icon"><Coins aria-hidden="true" /></span>
        <div><h2 id="portfolio-heading">Your Gold Portfolio</h2><p>Your wealth. Your story.</p></div>
        <button onClick={() => navigate("/profile")}>View Portfolio <ArrowRight aria-hidden="true" /></button>
      </div>
      <div className="home-portfolio-stats">
        <Coins className="home-balance-icon" aria-hidden="true" />
        <div><p>Total Gold</p><strong>{balanceGrams.toFixed(2)} <small>g</small></strong></div>
        <div className="home-value"><p>Current Value</p><strong>{formatCurrency(value)}</strong></div>
        <div className="home-portfolio-chart" aria-hidden="true"><PriceChart data={Array.from({ length: 13 }, (_, i) => ({ date: String(i), price: value }))} height={40} color="#00c68b" /></div>
        <div className="home-performance" aria-label={`Indicative portfolio return: ${returnLabel}`}><span><TrendingUp aria-hidden="true" /> {returnLabel}</span><p>Indicative return</p></div>
      </div>
    </section>
  );
}
