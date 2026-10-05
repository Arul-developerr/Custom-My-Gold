import type { PersonalizedCoinConfig } from '../data/coinData';
import type { DashboardAddress } from './dashboard';
import type { PricingSnapshot } from './payment';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth?: string;
  gender?: "male" | "female" | "unspecified";
  city?: string;
  avatarInitial: string;
  avatarDataUrl?: string;
  memberSince?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  profileCompleted?: boolean;
  profileSetupStep?: "personal" | "address" | "complete";
  profileSetupAddressId?: string;
}

export type GoldPurity = "24K" | "22K" | "18K";

export interface GoldPricePoint {
  date: string;
  price: number;
}

export interface GoldPrices {
  "24K": number;
  "22K": number;
  "18K": number;
  changePercent: number;
  changeAbsolute: number;
  lastUpdated: string;
  history: GoldPricePoint[];
}

export type OrderStatus = "Processing" | "Delivered" | "Cancelled";
export type OrderType = "Buy" | "Sell" | "Save";

export interface Order {
  id: string;
  type: OrderType;
  purity: GoldPurity | '14K';
  grams: number;
  amount: number;
  pricePerGram: number;
  status: OrderStatus;
  date: string;
  paymentMethod?: string;
  productType?: 'personalized-coin' | 'digital-gold';
  customization?: PersonalizedCoinConfig;
  metal?: 'gold';
  transactionId?: string;
  checkoutId?: string;
  createdAt?: string;
  paymentStatus?: 'demo-paid';
  pricingSnapshot?: PricingSnapshot;
  purchasedCartItemId?: string;
  deliveryAddress?: DashboardAddress;
}

export type SavingsFrequency = "daily" | "weekly" | "monthly" | "custom";

export interface SavingsPlan {
  frequency: SavingsFrequency;
  amount: number;
  autoSave: boolean;
  active: boolean;
}

export interface Portfolio {
  balanceGrams: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "kyc" | "payments" | "orders" | "account";
}

// ─── OTP / Authentication Flow ─────────────────────────────────────

export type AuthFlow = "signup" | "login";
export type VerificationMethod = "email" | "phone";

export interface OtpState {
  authFlow: AuthFlow;
  verificationMethod: VerificationMethod;
  destination: string;       // full email/phone (will be masked in UI)
  fullName?: string;         // populated during signup
  identifier?: string;       // raw identifier entered by user
}
