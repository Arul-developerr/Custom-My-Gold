import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Order, OtpState, SavingsPlan, User } from "../types";
import { saveState } from "../utils/storage";
import { accountJournal, accountJournalKey, accountStateKey, emptyAppState, initialAccountState, loadAccount, persistAccount, resetCurrentAccount, saveSession, verifiedAccount } from "../utils/accountPersistence";
import { generateOrderId } from "../data/goldData";
import { calculateCoinPrice, coinValidation, getCoinRate, type CoinCartItem, type CoinDraft, type PersonalizedCoinConfig } from '../data/coinData';
import { coinCheckout, digitalGoldCheckout, settleCheckout, recoverPaidOrders } from '../utils/checkout';
import type { CheckoutSession, DemoPaymentResult } from '../types/payment';
import { addressErrors, deliveryAddresses, personalErrors } from '../utils/profileSetup';
import { upsertAddress } from '../data/dashboardData';
import type { DashboardAddress, DashboardAccountState } from '../types/dashboard';
import type { InvestmentSelection, InvestmentState } from '../types/investments';
import { createInvestmentReview, confirmInvestment } from '../utils/investments';

export interface AppState {
  accountId: string | null;
  isAuthenticated: boolean;
  isVerified: boolean;
  hasSeenOnboarding: boolean;
  user: User;
  balanceGrams: number;
  orders: Order[];
  savingsPlan: SavingsPlan | null;
  notifications: number;
  otpState: OtpState | null;
  coinDraft: CoinDraft;
  cartItems: CoinCartItem[];
  checkout: CheckoutSession | null;
  demoWalletBalance: number;
  dashboardAccount: DashboardAccountState;
  investments: InvestmentState;
}

interface AppContextValue extends AppState {
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  login: (identifier: string) => void;
  signup: (fullName: string, identifier: string) => void;
  initOtp: (otp: OtpState) => void;
  verifyAccount: () => void;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  saveProfileSetup: (updates: Partial<User>, address?: DashboardAddress, complete?: boolean) => void;
  buyGold: (amountRupees: number, grams: number, pricePerGram: number) => Order;
  sellGold: (grams: number, pricePerGram: number) => Order;
  setSavingsPlan: (plan: SavingsPlan) => void;
  cancelOrder: (orderId: string) => void;
  clearNotifications: () => void;
  resetDemoData: () => void;
  setCoinDraft: (update: CoinDraft | ((draft: CoinDraft) => CoinDraft)) => void;
  addCoinToCart: (config: PersonalizedCoinConfig, editingId?: string | null) => string;
  removeCoinFromCart: (id: string) => void;
  beginCoinCheckout: () => void;
  selectDeliveryAddress: (id: string) => void;
  beginDigitalCheckout: (amount: number, grams: number, rate: number) => void;
  completeDemoPayment: (result: DemoPaymentResult) => Order[];
  updateDashboardAccount: (update: (account: DashboardAccountState) => DashboardAccountState, strict?: boolean) => void;
  updateInvestments: (update: (current: InvestmentState) => InvestmentState) => void;
  beginInvestmentReview: (selection: InvestmentSelection) => void;
  confirmDemoInvestment: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialAccountState);

  useEffect(() => { persistAccount(state); }, [state]);
  const currentState = useRef(state);
  useLayoutEffect(() => { currentState.current = state; }, [state]);
  const commit = (next: AppState) => {
    currentState.current = next;
    persistAccount(next);
    setState(next);
  };
  useEffect(() => {
    const syncCommerce = (event: StorageEvent) => {
      const local = currentState.current;
      const id = local.accountId;
      if (!id || ![accountStateKey(id), accountJournalKey(id)].map(key => 'mmg:' + key).includes(event.key ?? '')) return;
      const stored = loadAccount(id);
      if (!stored) return;
      // Another account's storage/session updates never enter this tab's state.
      const next = { ...stored, isAuthenticated: local.isAuthenticated, isVerified: local.isVerified, hasSeenOnboarding: local.hasSeenOnboarding, otpState: local.otpState };
      if (JSON.stringify(next) !== JSON.stringify(local)) {
        currentState.current = next;
        setState(next);
      }
    };
    window.addEventListener('storage', syncCommerce);
    return () => window.removeEventListener('storage', syncCommerce);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      saveProfileSetup: (updates, address, complete = false) => {
        const local = currentState.current;
        if (!local.accountId || !local.isVerified) throw new Error('Sign in to save your profile.');
        const user = { ...local.user, ...updates, avatarInitial: (updates.fullName ?? local.user.fullName).trim().charAt(0).toUpperCase() || 'G' };
        if (complete && (Object.keys(personalErrors(user)).length || !address || Object.keys(addressErrors(address)).length)) throw new Error('Please complete your personal and address details.');
        const next = { ...local, user: { ...user, ...(complete ? { profileCompleted: true, profileSetupStep: 'complete' as const } : {}) }, dashboardAccount: address ? { ...local.dashboardAccount, addresses: upsertAddress(local.dashboardAccount.addresses, { ...address, isDraft: !complete, isDefault: complete }) } : local.dashboardAccount };
        // Persist first: a quota/blocked-storage failure keeps the form and old account intact.
        persistAccount(next, true);
        currentState.current = next;
        setState(next);
      },
      updateInvestments: update => commit({ ...currentState.current, investments: update(currentState.current.investments) }),
      beginInvestmentReview: selection => commit({ ...currentState.current, investments: { ...currentState.current.investments, review: createInvestmentReview(selection) } }),
      confirmDemoInvestment: id => commit({ ...currentState.current, investments: confirmInvestment(currentState.current.investments, id) }),
      updateDashboardAccount: (update, strict = false) => {
        const current = currentState.current;
        const next = { ...current, dashboardAccount: update(current.dashboardAccount) };
        persistAccount(next, strict); currentState.current = next; setState(next);
      },
      setCoinDraft: update => setState(s => ({ ...s, coinDraft: typeof update === 'function' ? update(s.coinDraft) : update })),
      addCoinToCart: (config, editingId) => {
        const invalid = coinValidation(config);
        if (invalid) throw new Error(invalid);
        const id = editingId && state.cartItems.some(item => item.id === editingId) ? editingId : crypto.randomUUID();
        const item: CoinCartItem = { ...config, front: { ...config.front }, back: { ...config.back }, id, price: calculateCoinPrice(config.weight, config.purity), pricePerGram: getCoinRate(config.purity) };
        setState(s => ({ ...s, cartItems: s.cartItems.some(existing => existing.id === id) ? s.cartItems.map(existing => existing.id === id ? item : existing) : [...s.cartItems, item], coinDraft: { ...s.coinDraft, editingCartId: null } }));
        return id;
      },
      removeCoinFromCart: id => setState(s => ({ ...s, cartItems: s.cartItems.filter(item => item.id !== id), coinDraft: { ...s.coinDraft, editingCartId: s.coinDraft.editingCartId === id ? null : s.coinDraft.editingCartId } })),
      beginCoinCheckout: () => {
        const current = currentState.current;
        const addresses = deliveryAddresses(current.dashboardAccount.addresses);
        commit({ ...current, checkout: { ...coinCheckout(current.cartItems), deliveryAddressId: (addresses.find(address => address.isDefault) ?? addresses[0])?.id } });
      },
      selectDeliveryAddress: id => {
        const current = currentState.current;
        if (!current.checkout || !deliveryAddresses(current.dashboardAccount.addresses).some(address => address.id === id)) return;
        commit({ ...current, checkout: { ...current.checkout, deliveryAddressId: id } });
      },
      beginDigitalCheckout: (amount, grams, rate) => commit({ ...currentState.current, checkout: digitalGoldCheckout(amount, grams, rate) }),
      completeDemoPayment: result => {
        // Reconcile the commerce state before committing: another tab may have
        // completed this checkout while the demo progress indicator was running.
        const local = currentState.current;
        if (!local.accountId || !local.isAuthenticated) throw new Error('Sign in before completing a purchase.');
        const stored = loadAccount(local.accountId) ?? local;
        const journal = accountJournal(local.accountId);
        const current = recoverPaidOrders({ ...local, checkout: stored.checkout === undefined ? local.checkout : stored.checkout, orders: stored.orders ?? local.orders, cartItems: stored.cartItems ?? local.cartItems, balanceGrams: stored.balanceGrams ?? local.balanceGrams, demoWalletBalance: stored.demoWalletBalance ?? local.demoWalletBalance }, journal);
        const settled = settleCheckout(current, result);
        // Journal the exact committed objects; this is not a separate receipt order.
        const ids = new Set(journal.map(order => order.id));
        saveState(accountJournalKey(local.accountId), [...settled.orders.filter(order => !ids.has(order.id)), ...journal]);
        commit({ ...current, ...settled.next, coinDraft: { ...current.coinDraft, editingCartId: null } });
        return settled.orders;
      },
      completeOnboarding: () => {
        const next = { ...currentState.current, hasSeenOnboarding: true };
        saveSession(next);
        commit(next);
      },
      resetOnboarding: () => {
        const next = { ...currentState.current, hasSeenOnboarding: false };
        saveSession(next);
        commit(next);
      },
      login: (_identifier: string) => setState(s => ({ ...s, hasSeenOnboarding: true })),
      signup: (_fullName: string, _identifier?: string) => setState(s => ({ ...s, hasSeenOnboarding: true })),

      // Pending authentication cannot expose the previous account's data.
      initOtp: otp => {
        persistAccount(currentState.current);
        const next = { ...emptyAppState(), hasSeenOnboarding: true, otpState: otp };
        saveSession(next);
        commit(next);
      },
      verifyAccount: () => {
        const otp = currentState.current.otpState;
        if (!otp) return;
        const next = verifiedAccount(otp);
        persistAccount(next, true);
        saveSession(next, undefined, true);
        currentState.current = next;
        setState(next);
      },
      logout: () => {
        const previous = currentState.current;
        persistAccount(previous);
        const next = { ...emptyAppState(), hasSeenOnboarding: previous.hasSeenOnboarding };
        saveSession(next, previous.accountId);
        commit(next);
      },
      updateProfile: updates => {
        const local = currentState.current;
        const next = { ...local, user: { ...local.user, ...updates, avatarInitial: (updates.fullName ?? local.user.fullName).trim().charAt(0).toUpperCase() || 'G', emailVerified: updates.email !== undefined && updates.email !== local.user.email ? false : local.user.emailVerified, phoneVerified: updates.phone !== undefined && updates.phone !== local.user.phone ? false : local.user.phoneVerified }, dashboardAccount: { ...local.dashboardAccount, addresses: local.dashboardAccount.addresses.map(address => address.isDefault ? { ...address, ...(updates.city !== undefined ? { city: updates.city } : {}), ...(updates.fullName && address.name === local.user.fullName ? { name: updates.fullName } : {}) } : address) } };
        persistAccount(next, true); currentState.current = next; setState(next);
      },
      buyGold: (amountRupees, grams, pricePerGram) => {
        const order: Order = {
          id: generateOrderId(),
          type: "Buy",
          purity: "24K",
          grams,
          amount: amountRupees,
          pricePerGram,
          status: "Delivered",
          date: new Date().toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          paymentMethod: "UPI (XXXX1234)",
        };
        setState((s) => ({
          ...s,
          balanceGrams: Math.round((s.balanceGrams + grams) * 10000) / 10000,
          orders: [order, ...s.orders],
        }));
        return order;
      },
      sellGold: (grams, pricePerGram) => {
        const amount = Math.round(grams * pricePerGram);
        const order: Order = {
          id: generateOrderId(),
          type: "Sell",
          purity: "24K",
          grams,
          amount,
          pricePerGram,
          status: "Delivered",
          date: new Date().toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          paymentMethod: "Bank Transfer",
        };
        setState((s) => ({
          ...s,
          balanceGrams: Math.max(0, Math.round((s.balanceGrams - grams) * 10000) / 10000),
          orders: [order, ...s.orders],
        }));
        return order;
      },
      setSavingsPlan: (plan) => setState((s) => ({ ...s, savingsPlan: plan })),
      cancelOrder: (orderId) =>
        setState((s) => ({
          ...s,
          orders: s.orders.map((o) =>
            o.id === orderId ? { ...o, status: "Cancelled" as const } : o
          ),
        })),
      clearNotifications: () => setState((s) => ({ ...s, notifications: 0 })),
      resetDemoData: () => {
        const next = resetCurrentAccount(currentState.current);
        saveSession(next);
        commit(next);
      },
    }),
    [state]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
