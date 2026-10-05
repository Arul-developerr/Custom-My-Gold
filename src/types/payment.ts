import type { CoinPurity, PersonalizedCoinConfig } from '../data/coinData';

export type PaymentMethod = 'UPI' | 'Card' | 'Net Banking' | 'Demo Wallet';
export interface PricingSnapshot {
  pricePerGram: number;
  grams: number;
  purity: CoinPurity;
  metal: 'gold';
  metalValue: number;
  total: number;
  capturedAt: string;
  excludesAdditionalCharges: true;
}
export interface CheckoutItem {
  id: string;
  product: 'personalized-coin' | 'digital-gold';
  pricing: PricingSnapshot;
  customization?: PersonalizedCoinConfig;
}
export interface CheckoutSession {
  id: string;
  items: CheckoutItem[];
  total: number;
  createdAt: string;
  completedTransactionId?: string;
  deliveryAddressId?: string;
}
export interface DemoPaymentResult {
  success: true;
  transactionId: string;
  paidAt: string;
  paymentMethod: PaymentMethod;
  amount: number;
  checkoutId: string;
}
export interface PaymentFields {
  upi: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardholder: string;
  bank: string;
}
export const EMPTY_PAYMENT_FIELDS: PaymentFields = { upi: '', cardNumber: '', expiry: '', cvv: '', cardholder: '', bank: '' };
