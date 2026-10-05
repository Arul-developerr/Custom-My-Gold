import { HOME_METAL_QUOTES } from "./homeData";
import { INVESTMENT_PRODUCTS } from './investmentProducts';

export type InvestmentMetal = "gold" | "silver";
export type PurchaseMode = "amount" | "weight";

export function getInvestmentQuote(metal: InvestmentMetal) {
  const quote = HOME_METAL_QUOTES.find((item) => item.id === (metal === "gold" ? "24k" : "silver"));
  if (!quote) throw new Error("Missing investment metal quote");
  return { ...quote, pricePerGram: Number(quote.price.replace(/[^\d.]/g, "")) };
}

export const INVESTMENT_AMOUNT_PRESETS = [500, 1000, 2000, 5000, 10000];
export const INVESTMENT_WEIGHT_PRESETS = [1, 2, 5, 10];
export const INVESTMENT_RANGES = ["1D", "1W", "1M", "1Y", "ALL"];

/** Illustrative trend only; the supplied reference quotes are static. */
export function getInvestmentChart(pricePerGram: number, range: string) {
  const rangeIndex = INVESTMENT_RANGES.indexOf(range);
  return Array.from({ length: 14 }, (_, i) => ({
    date: String(i),
    price: pricePerGram * (0.975 + i * 0.0019 + Math.sin(i * 1.8 + rangeIndex) * 0.002),
  }));
}
// Retain the approved Buy page copy and artwork; destinations come from the product catalog.
const BUY_OPTION_COPY: Record<string, { title: string; description: string; image: string }> = {
  sip: { title: 'SIP', description: 'Build your gold savings gradually.', image: '/home/savings-jar.jpg' },
  funds: { title: 'Mutual Funds', description: 'Diversify your investments.', image: '/home/hero-gold.jpg' },
  etf: { title: 'ETF', description: 'Invest with market-linked exposure.', image: '/home/home-savings-growth.jpg' },
  fd: { title: 'FD', description: 'Explore fixed-return savings.', image: '/home/gold-bars.jpg' },
};
export const INVESTMENT_OPTIONS = INVESTMENT_PRODUCTS.filter(product => product.id !== 'gold').map(product => ({ ...product, ...BUY_OPTION_COPY[product.id] }));
