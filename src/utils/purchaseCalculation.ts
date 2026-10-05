import type { PurchaseMode } from "../data/investmentData";

/** Calculate using the selected quote. Round only payable currency to paise. */
export function calculatePurchase(input: string, mode: PurchaseMode, pricePerGram: number) {
  const value = Number(input);
  const valid = input.trim() !== "" && Number.isFinite(value) && value > 0 && Number.isFinite(pricePerGram) && pricePerGram > 0;
  if (!valid) return { amount: 0, grams: 0, valid: false };
  const amountInPaise = Math.round((mode === "amount" ? value : value * pricePerGram) * 100);
  if (!Number.isSafeInteger(amountInPaise)) return { amount: 0, grams: 0, valid: false };
  const amount = amountInPaise / 100;
  const grams = mode === "weight" ? value : amount / pricePerGram;
  return { amount, grams, valid: amount >= 1 && grams >= 0.0001 };
}

export function formatPurchaseAmount(value: number) {
  return `₹${value.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export function formatPurchaseWeight(value: number) {
  return value.toLocaleString("en-IN", { minimumFractionDigits: 3, maximumFractionDigits: 4 });
}
