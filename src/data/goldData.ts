import type { FAQItem, GoldPrices } from "../types";

// Base 24K price; 22K/18K derived by standard purity ratios.
const BASE_24K = 6932;

function buildHistory(base: number, days: number): { date: string; price: number }[] {
  const points: { date: string; price: number }[] = [];
  let price = base - 500;
  const start = new Date();
  start.setDate(start.getDate() - (days - 1));

  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    // gentle upward drift with small noise, deterministic via sine
    const drift = (i / days) * 500;
    const noise = Math.sin(i * 1.3) * 35;
    price = base - 500 + drift + noise;
    points.push({
      date: d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" }),
      price: Math.round(price),
    });
  }
  // ensure last point matches base exactly
  points[points.length - 1].price = base;
  return points;
}

export const MOCK_GOLD_PRICES: GoldPrices = {
  "24K": BASE_24K,
  "22K": Math.round(BASE_24K * 0.9175),
  "18K": Math.round(BASE_24K * 0.75),
  changePercent: 1.2,
  changeAbsolute: 82,
  lastUpdated: new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }),
  history: buildHistory(BASE_24K, 12),
};

export const SELL_PRICE_24K = BASE_24K - 42; // slight spread below buy price

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I complete my KYC?",
    answer:
      "Go to My Profile > Personal Information and upload a valid government ID along with a selfie. Verification usually completes within 24 hours.",
    category: "kyc",
  },
  {
    id: "faq-2",
    question: "How is the gold price calculated?",
    answer:
      "Our gold price is updated in real time based on domestic bullion market rates, inclusive of applicable taxes, with no hidden markups.",
    category: "payments",
  },
  {
    id: "faq-3",
    question: "How long does delivery take?",
    answer:
      "Physical gold delivery typically takes 5-7 business days after you place a redemption request, depending on your pin code.",
    category: "orders",
  },
  {
    id: "faq-4",
    question: "Can I cancel my order?",
    answer:
      "Orders can be cancelled within 30 minutes of purchase if they have not yet been processed. Visit My Orders to request a cancellation.",
    category: "orders",
  },
  {
    id: "faq-5",
    question: "How do I get a refund?",
    answer:
      "Refunds for cancelled or failed transactions are credited back to your original payment method within 5-7 business days.",
    category: "payments",
  },
  {
    id: "faq-6",
    question: "What documents are needed for KYC verification?",
    answer:
      "You'll need a PAN card and one address proof such as Aadhaar, passport, or voter ID.",
    category: "kyc",
  },
  {
    id: "faq-7",
    question: "Is my account information secure?",
    answer:
      "Yes. We use bank-grade encryption and never share your personal information with third parties without consent.",
    category: "account",
  },
];

export function formatCurrency(value: number): string {
  return `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export function formatGrams(value: number): string {
  return `${value.toLocaleString("en-IN", { maximumFractionDigits: 4 })} g`;
}

export function gramsForAmount(amount: number, pricePerGram: number): number {
  if (pricePerGram <= 0) return 0;
  return Math.round((amount / pricePerGram) * 10000) / 10000;
}

export function amountForGrams(grams: number, pricePerGram: number): number {
  return Math.round(grams * pricePerGram);
}

export function generateOrderId(): string {
  const num = Math.floor(100000 + Math.random() * 899999);
  return `#MMG${num}`;
}
