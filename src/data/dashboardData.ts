import type { Order, User } from "../types";
import type { CoinDraft, PersonalizedCoinConfig } from "./coinData";
import { getCoinRate } from "./coinData";
import { restoreCoinCart } from "../utils/coinPersistence";
import type {
  DashboardAccountState,
  DashboardAddress,
  DashboardNotification,
  DashboardTransaction,
  DemoPaymentMethod,
  PerformancePeriod,
  SavedDesign,
} from "../types/dashboard";

export const DASHBOARD_LINKS = [
  {
    label: "Personal information",
    description: "Your details and photograph",
    to: "/profile/edit",
    icon: "user",
  },
  {
    label: "Saved designs",
    description: "Keep your gold stories close",
    to: "/profile/saved-designs",
    icon: "gem",
  },
  {
    label: "Addresses",
    description: "Manage your delivery details",
    to: "/profile/addresses",
    icon: "pin",
  },
  {
    label: "Payment methods",
    description: "Demo methods and preferences",
    to: "/profile/payment-methods",
    icon: "card",
  },
  {
    label: "Notifications",
    description: "Orders, payments and your account",
    to: "/notifications",
    icon: "bell",
  },
  {
    label: "Settings",
    description: "Your dashboard preferences",
    to: "/profile/settings",
    icon: "settings",
  },
  {
    label: "Help & support",
    description: "Find an answer or contact us",
    to: "/help",
    icon: "help",
  },
  {
    label: "Terms & policies",
    description: "Read the demo policy information",
    to: "/terms",
    icon: "file",
  },
  {
    label: "Privacy",
    description: "Information about this demo",
    to: "/privacy",
    icon: "shield",
  },
] as const;
export const DASHBOARD_QUICK_ACTIONS = [
  {
    label: "Buy gold",
    description: "Add to your future",
    to: "/buy",
    icon: "gold",
  },
  {
    label: "Start savings",
    description: "Build a regular habit",
    to: "/save",
    icon: "calendar",
  },
  {
    label: "Craft a coin",
    description: "Make it personal",
    to: "/personalized-coin",
    icon: "gem",
  },
  {
    label: "Gift gold",
    description: "A meaningful gesture",
    to: "/gift",
    icon: "gift",
  },
] as const;
export const PERFORMANCE_PERIODS: PerformancePeriod[] = [
  "1D",
  "1W",
  "1M",
  "3M",
  "1Y",
  "ALL",
];
const PERFORMANCE_SHAPES: Record<PerformancePeriod, number[]> = {
  "1D": [0.994, 0.996, 0.995, 0.998, 0.996, 0.999, 0.998, 1],
  "1W": [0.982, 0.985, 0.979, 0.99, 0.987, 0.994, 0.992, 1],
  "1M": [0.955, 0.967, 0.96, 0.975, 0.972, 0.984, 0.98, 1],
  "3M": [0.912, 0.935, 0.926, 0.952, 0.946, 0.97, 0.977, 1],
  "1Y": [0.78, 0.815, 0.798, 0.85, 0.83, 0.907, 0.952, 1],
  ALL: [0.68, 0.731, 0.714, 0.808, 0.783, 0.879, 0.94, 1],
};
export const NOTIFICATION_CATEGORIES = [
  "Orders",
  "Payments",
  "Gold",
  "Offers",
  "Account",
] as const;
export const TRANSACTION_FILTERS = [
  "All",
  "Gold",
  "SIP",
  "Coin",
  "Gift",
  "Refund",
] as const;
export const ORDER_FILTERS = [
  "All",
  "Active",
  "Completed",
  "Cancelled",
] as const;
export const DEMO_PAYMENT_LABELS = {
  UPI: "demo••••@upi",
  Card: "Demo card •••• 4821",
};
export const DASHBOARD_HELP_CATEGORIES = [
  "Gold",
  "Craft",
  "Orders",
  "Payments",
  "Account",
] as const;
export const DASHBOARD_FAQS: {
  id: string;
  category: (typeof DASHBOARD_HELP_CATEGORIES)[number];
  question: string;
  answer: string;
}[] = [
  {
    id: "gold-quotes",
    category: "Gold",
    question: "Are gold prices and returns live?",
    answer:
      "Prices are static reference quotes. Dashboard trends and opening cost basis are illustrative. No live market feed or verified investment account is connected.",
  },
  {
    id: "gold-history",
    category: "Gold",
    question: "Where can I see my gold holdings?",
    answer:
      "Open View portfolio from your dashboard to see owned gold, product and purity breakdowns, and purchase history. Saved transaction amounts retain their original purchase rates.",
  },
  {
    id: "craft-save",
    category: "Craft",
    question: "How do I save a personalized coin design?",
    answer:
      "Create your coin in Craft, then open Saved designs in your account and choose Save current draft. Both faces, messages, artwork, purity and weight are saved in this browser.",
  },
  {
    id: "craft-edit",
    category: "Craft",
    question: "Can I return to a saved design?",
    answer:
      "Choose View design or Edit in Craft from Saved designs. Your saved choices are restored into the existing Craft flow; they do not change a previously purchased coin.",
  },
  {
    id: "order-history",
    category: "Orders",
    question: "Where are my orders and receipts?",
    answer:
      "Your dashboard links to order history and individual details. Orders with a saved payment transaction include View gold receipt. Older demo records may not have a receipt.",
  },
  {
    id: "order-delivery",
    category: "Orders",
    question: "Does this demo deliver physical gold?",
    answer:
      "No. Local order statuses demonstrate the flow, without shipping or courier tracking. The timeline shows only stages recorded in the order.",
  },
  {
    id: "payment-demo",
    category: "Payments",
    question: "Does a demo payment charge real money?",
    answer:
      "No. Checkout simulates a payment and saves an order locally. Saved account payment methods use fixed fictional masked labels and never store real payment credentials.",
  },
  {
    id: "payment-refund",
    category: "Payments",
    question: "Can the demo issue a refund?",
    answer:
      "No money is collected, so no real refund is issued. A cancelled local order is not a confirmed refund transaction.",
  },
  {
    id: "account-storage",
    category: "Account",
    question: "Where is my account information saved?",
    answer:
      "Profile details, addresses, designs and preferences use this browser’s local storage. Clearing browser data removes them. The demo does not provide production authentication, KYC or encrypted financial account storage.",
  },
  {
    id: "account-support",
    category: "Account",
    question: "How does the support form work?",
    answer:
      "Contact support opens a demo form. Submitting saves a request and reference in this browser. It does not send an email or contact a support service.",
  },
];
// The existing seed balance predates the recorded ledger. Its cost basis is
// illustrative and always labelled; recorded purchases keep their saved rate.
export const DEMO_OPENING_RATE = 6932;
export function defaultDashboardAccount(): DashboardAccountState {
  return {
    addresses: [],
    paymentMethods: [],
    savedDesigns: [],
    readNotifications: [],
    monthlyGoal: 5000,
    supportRequests: [],
    preferences: {
      hidePortfolio: false,
      language: "English",
      notifications: {
        Orders: true,
        Payments: true,
        Gold: true,
        Offers: false,
        Account: true,
      },
    },
  };
}
export function restoreDashboardAccount(
  raw: Partial<DashboardAccountState> | undefined,
): DashboardAccountState {
  const base = defaultDashboardAccount();
  if (!raw || typeof raw !== "object") return base;
  const addresses = Array.isArray(raw.addresses)
    ? raw.addresses.filter(
        (item) =>
          item &&
          typeof item.id === "string" &&
          ["Home", "Work", "Other"].includes(item.label) &&
          [item.name, item.line, item.city, item.postalCode].every(
            (value) => typeof value === "string",
          ),
      )
    : [];
  const methods = Array.isArray(raw.paymentMethods)
    ? raw.paymentMethods
        .filter(
          (item) =>
            item &&
            typeof item.id === "string" &&
            ["UPI", "Card"].includes(item.kind),
        )
        .map((item) => ({
          id: item.id,
          kind: item.kind,
          isDefault: item.isDefault === true,
          label: DEMO_PAYMENT_LABELS[item.kind],
        }))
    : [];
  const designs = Array.isArray(raw.savedDesigns)
    ? raw.savedDesigns.flatMap((item) => {
        if (
          !item ||
          typeof item.id !== "string" ||
          typeof item.name !== "string" ||
          !item.config
        )
          return [];
        const config = restoreCoinCart([{ ...item.config, id: item.id }])[0];
        return config
          ? [
              {
                id: item.id,
                name: item.name,
                createdAt:
                  typeof item.createdAt === "string" ? item.createdAt : "",
                config: copyConfiguration(config),
              },
            ]
          : [];
      })
    : [];
  return {
    ...base,
    addresses: normalizeDefaults(addresses.map(address => ({
      ...address,
      line2: typeof address.line2 === 'string' ? address.line2 : '',
      state: typeof address.state === 'string' ? address.state : '',
      country: typeof address.country === 'string' ? address.country : '',
      isDraft: address.isDraft === true,
    }))),
    paymentMethods: normalizeDefaults(methods),
    savedDesigns: designs,
    readNotifications: Array.isArray(raw.readNotifications)
      ? raw.readNotifications.filter((id) => typeof id === "string")
      : [],
    monthlyGoal:
      Number.isFinite(raw.monthlyGoal) && raw.monthlyGoal! > 0
        ? raw.monthlyGoal!
        : base.monthlyGoal,
    supportRequests: Array.isArray(raw.supportRequests)
      ? raw.supportRequests
          .filter(
            (item) =>
              item &&
              [item.id, item.subject, item.message, item.createdAt].every(
                (value) => typeof value === "string",
              ),
          )
          .slice(0, 50)
      : [],
    preferences: {
      hidePortfolio: raw.preferences?.hidePortfolio === true,
      language: raw.preferences?.language === "Tamil" ? "Tamil" : "English",
      notifications: Object.fromEntries(
        NOTIFICATION_CATEGORIES.map((category) => [
          category,
          typeof raw.preferences?.notifications?.[category] === "boolean"
            ? raw.preferences.notifications[category]
            : base.preferences.notifications[category],
        ]),
      ) as DashboardAccountState["preferences"]["notifications"],
    },
  };
}
function normalizeDefaults<T extends { isDefault: boolean }>(items: T[]): T[] {
  const selected = Math.max(
    0,
    items.findIndex((item) => item.isDefault),
  );
  return items.map((item, index) => ({
    ...item,
    isDefault: index === selected,
  }));
}
export function upsertAddress(
  items: DashboardAddress[],
  address: DashboardAddress,
) {
  const next = items.some((item) => item.id === address.id)
    ? items.map((item) => (item.id === address.id ? address : item))
    : [...items, address];
  return normalizeDefaults(
    address.isDefault
      ? next.map((item) => ({ ...item, isDefault: item.id === address.id }))
      : next,
  );
}
export function removeDefaultItem<T extends { id: string; isDefault: boolean }>(
  items: T[],
  id: string,
) {
  return normalizeDefaults(items.filter((item) => item.id !== id));
}
export function setDefaultItem<T extends { id: string; isDefault: boolean }>(
  items: T[],
  id: string,
) {
  return normalizeDefaults(
    items.map((item) => ({ ...item, isDefault: item.id === id })),
  );
}
export function addDemoMethod(
  items: DemoPaymentMethod[],
  kind: DemoPaymentMethod["kind"],
  id: string,
) {
  return normalizeDefaults([
    ...items,
    { id, kind, label: DEMO_PAYMENT_LABELS[kind], isDefault: false },
  ]);
}
export function restoreSavedDesign(
  draft: CoinDraft,
  config: PersonalizedCoinConfig,
): CoinDraft {
  return {
    ...draft,
    occasion: config.occasion,
    weight: config.weight,
    purity: config.purity,
    gift: config.gift,
    side: "front",
    editingCartId: null,
    customizations: {
      ...draft.customizations,
      [config.occasion]: {
        front: { ...config.front },
        back: { ...config.back },
      },
    },
  };
}
export function newSavedDesign(
  config: PersonalizedCoinConfig,
  id: string,
  createdAt: string,
): SavedDesign {
  return {
    id,
    createdAt,
    name: config.front.message.trim() || "Untitled gold story",
    config: copyConfiguration(config),
  };
}
function copyConfiguration(
  config: PersonalizedCoinConfig,
): PersonalizedCoinConfig {
  return {
    type: "personalized-coin",
    occasion: config.occasion,
    front: { ...config.front },
    back: { ...config.back },
    weight: config.weight,
    purity: config.purity,
    gift: config.gift,
  };
}
export function orderTimestamp(order: Order) {
  const value = Date.parse(order.createdAt || order.date);
  return Number.isFinite(value) ? value : 0;
}
export function sortedOrders(orders: Order[]) {
  return [...orders].sort((a, b) => orderTimestamp(b) - orderTimestamp(a));
}
export function productName(order: Order) {
  return order.productType === "personalized-coin"
    ? order.customization?.gift
      ? "Gift gold coin"
      : "Personalized gold coin"
    : order.type === "Save"
      ? "Gold savings"
      : order.type === "Sell"
        ? "Gold sale"
        : "Digital gold";
}
export function orderPath(order: Order) {
  return `/profile/orders/${encodeURIComponent(order.id.replace(/^#/, ""))}`;
}
export function receiptPath(order: Order) {
  return order.transactionId
    ? `/order/success?transaction=${encodeURIComponent(order.transactionId)}`
    : null;
}
export function dashboardTransactions(orders: Order[]): DashboardTransaction[] {
  const groups = new Map<string, Order[]>();
  for (const order of sortedOrders(orders)) {
    const id = order.transactionId || order.id.replace(/^#/, "");
    groups.set(id, [...(groups.get(id) || []), order]);
  }
  return Array.from(groups, ([id, group]) => {
    const first = group[0];
    const category = group.some((item) => item.customization?.gift)
      ? "Gift"
      : group.some((item) => item.productType === "personalized-coin")
        ? "Coin"
        : first.type === "Save"
          ? "SIP"
          : "Gold";
    return {
      id,
      category,
      title:
        group.length > 1 ? `${group.length} gold items` : productName(first),
      amount: group.reduce((sum, item) => sum + item.amount, 0),
      grams: group.reduce(
        (sum, item) => sum + (item.type === "Sell" ? -item.grams : item.grams),
        0,
      ),
      date: first.date,
      timestamp: orderTimestamp(first),
      status: group.every((item) => item.status === "Cancelled")
        ? "Cancelled"
        : group.some((item) => item.status === "Processing")
          ? "Processing"
          : "Completed",
      orders: group,
    };
  });
}
export function dashboardPortfolio(balance: number, orders: Order[]) {
  const lots = new Map<
    string,
    { purity: Order["purity"]; grams: number; invested: number }
  >();
  // Replay the digital ledger chronologically; sales reduce cost proportionally.
  for (const order of sortedOrders(orders).reverse()) {
    if (
      order.status !== "Delivered" ||
      order.productType === "personalized-coin"
    )
      continue;
    const lot = lots.get(order.purity) || {
      purity: order.purity,
      grams: 0,
      invested: 0,
    };
    if (order.type === "Sell") {
      const fraction =
        lot.grams > 0 ? Math.max(0, 1 - order.grams / lot.grams) : 0;
      lot.invested *= fraction;
      lot.grams *= fraction;
    } else {
      lot.grams += order.grams;
      lot.invested += order.pricingSnapshot?.metalValue ?? order.amount;
    }
    lots.set(order.purity, lot);
  }
  const recorded = Array.from(lots.values()).reduce(
    (sum, lot) => sum + lot.grams,
    0,
  );
  const unrecorded = Math.max(0, balance - recorded);
  // Cap inconsistent legacy records to the actual existing balance.
  const scale = recorded > balance && recorded > 0 ? balance / recorded : 1;
  const holdings = Array.from(lots.values())
    .filter((lot) => lot.grams > 0)
    .map((lot) => ({
      ...lot,
      grams: lot.grams * scale,
      invested: lot.invested * scale,
      product: "Digital gold",
      opening: false,
    }));
  if (unrecorded > 0.00001)
    holdings.push({
      purity: "24K",
      grams: unrecorded,
      invested: unrecorded * DEMO_OPENING_RATE,
      product: "Opening demo balance",
      opening: true,
    });
  const coins = orders.filter(
    (item) =>
      item.productType === "personalized-coin" && item.status === "Delivered",
  );
  coins.forEach((order) =>
    holdings.push({
      purity: order.purity,
      grams: order.grams,
      invested: order.pricingSnapshot?.metalValue ?? order.amount,
      product: "Personalized coin",
      opening: false,
    }),
  );
  const rows = holdings.map((lot, index) => ({
    ...lot,
    id: `holding-${index}`,
    value: lot.grams * getCoinRate(lot.purity),
  }));
  const value = rows.reduce((sum, lot) => sum + lot.value, 0),
    invested = rows.reduce((sum, lot) => sum + lot.invested, 0);
  return {
    value,
    invested,
    returns: invested > 0 ? value - invested : 0,
    returnPercent: invested > 0 ? ((value - invested) / invested) * 100 : 0,
    todayChange:
      invested > 0 ? Math.round(value) - Math.round(value * PERFORMANCE_SHAPES["1D"][0]) : 0,
    grams: rows.reduce((sum, lot) => sum + lot.grams, 0),
    digitalGrams: balance,
    openingGrams: unrecorded,
    holdings: rows,
    pendingCoinGrams: orders
      .filter(
        (item) =>
          item.productType === "personalized-coin" &&
          item.status === "Processing",
      )
      .reduce((sum, item) => sum + item.grams, 0),
  };
}
export function performancePoints(value: number, period: PerformancePeriod) {
  return PERFORMANCE_SHAPES[period].map((factor, index) => ({
    label: `${period} · ${index + 1}`,
    value: Math.round(value * factor),
  }));
}
export function dashboardNotifications(
  orders: Order[],
): DashboardNotification[] {
  const notes: DashboardNotification[] = dashboardTransactions(orders)
    .slice(0, 15)
    .map((transaction) => ({
      id: `order-${transaction.id}`,
      category: "Orders",
      title: `${transaction.title} · ${transaction.status.toLowerCase()}`,
      body: `View your saved record for ${transaction.grams.toFixed(4)} g.`,
      to: orderPath(transaction.orders[0]),
      date: transaction.date,
    }));
  const paid = dashboardTransactions(orders)
    .filter(
      (transaction) =>
        transaction.orders[0].paymentStatus === "demo-paid" &&
        receiptPath(transaction.orders[0]) !== null,
    )
    .slice(0, 10)
    .map((transaction) => ({
      id: `payment-${transaction.id}`,
      category: "Payments" as const,
      title: "Demo payment confirmed",
      body: "Your receipt is ready. No real money was charged.",
      to: receiptPath(transaction.orders[0])!,
      date: transaction.date,
    }));
  return [
    ...notes,
    ...paid,
    {
      id: "account-demo",
      category: "Account",
      title: "Your private demo dashboard",
      body: "Preferences and designs are stored in this browser. This is not a financial account.",
      to: "/profile/settings",
      date: "Account information",
    },
  ];
}
export function memberSince(user: User, orders: Order[]) {
  const earliest = orders
    .map(orderTimestamp)
    .filter((value) => value > 0)
    .sort((a, b) => a - b)[0];
  return (
    user.memberSince ||
    (earliest
      ? new Date(earliest).toLocaleDateString("en-IN", {
          month: "short",
          year: "numeric",
          timeZone: "Asia/Kolkata",
        })
      : "this demo")
  );
}
export function dashboardGreeting() {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: "Asia/Kolkata",
    }).format(new Date()),
  );
  return hour < 12
    ? "Good morning"
    : hour < 17
      ? "Good afternoon"
      : "Good evening";
}
