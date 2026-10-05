import type { PersonalizedCoinConfig } from "../data/coinData";
import type { Order } from "./index";

export type NotificationCategory =
  | "Orders"
  | "Payments"
  | "Gold"
  | "Offers"
  | "Account";
export interface DashboardAddress {
  id: string;
  label: "Home" | "Work" | "Other";
  name: string;
  line: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
  line2?: string;
  state?: string;
  country?: string;
  isDraft?: boolean;
}
export interface DemoPaymentMethod {
  id: string;
  kind: "UPI" | "Card";
  label: string;
  isDefault: boolean;
}
export interface SavedDesign {
  id: string;
  name: string;
  createdAt: string;
  config: PersonalizedCoinConfig;
}
export interface DashboardAccountState {
  addresses: DashboardAddress[];
  paymentMethods: DemoPaymentMethod[];
  savedDesigns: SavedDesign[];
  readNotifications: string[];
  monthlyGoal: number;
  supportRequests: {
    id: string;
    subject: string;
    message: string;
    createdAt: string;
  }[];
  preferences: {
    hidePortfolio: boolean;
    language: "English" | "Tamil";
    notifications: Record<NotificationCategory, boolean>;
  };
}
export type TransactionCategory = "Gold" | "SIP" | "Coin" | "Gift" | "Refund";
export interface DashboardTransaction {
  id: string;
  title: string;
  category: TransactionCategory;
  amount: number;
  grams: number;
  date: string;
  timestamp: number;
  status: string;
  orders: Order[];
}
export interface DashboardNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  to: string;
  date: string;
}
export type PerformancePeriod = "1D" | "1W" | "1M" | "3M" | "1Y" | "ALL";
