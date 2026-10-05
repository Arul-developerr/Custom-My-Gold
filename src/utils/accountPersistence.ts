import type { AppState } from '../context/AppContext';
import type { Order, OtpState, User } from '../types';
import { createCoinDraft } from '../data/occasionData';
import { defaultDashboardAccount, restoreDashboardAccount } from '../data/dashboardData';
import { defaultInvestmentState, restoreInvestmentState } from './investments';
import { restoreCoinCart, restoreCoinDraft } from './coinPersistence';
import { recoverPaidOrders } from './checkout';
import { loadState, saveState } from './storage';

interface Session {
  accountId: string | null;
  isAuthenticated: boolean;
  isVerified: boolean;
  hasSeenOnboarding: boolean;
  otpState: OtpState | null;
}

/** A fresh account contains no preview holdings, orders, plans or personal data. */
export function emptyAppState(): AppState {
  return {
    accountId: null, isAuthenticated: false, isVerified: false, hasSeenOnboarding: false,
    user: { id: '', fullName: '', email: '', phone: '', avatarInitial: 'G', profileCompleted: false, profileSetupStep: 'personal' },
    balanceGrams: 0, orders: [], savingsPlan: null, notifications: 0, otpState: null,
    coinDraft: createCoinDraft(), cartItems: [], checkout: null,
    // Fictional checkout spending allowance, never counted as an investment.
    demoWalletBalance: 100000,
    dashboardAccount: defaultDashboardAccount(), investments: defaultInvestmentState(),
  };
}

export function accountIdentity(identifier: string) {
  const value = identifier.trim();
  return value.includes('@') ? `email:${value.toLowerCase()}` : `phone:${value.replace(/[\s()-]/g, '')}`;
}
export const accountStateKey = (id: string) => `account:${id}:state`;
export const accountJournalKey = (id: string) => `account:${id}:completedDemoOrders`;
function accountIndex(): Record<string, string> {
  const raw = loadState<unknown>('accountIndex', {});
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return Object.fromEntries(Object.entries(raw).filter(([, id]) => typeof id === 'string' && id.length > 0));
}
export function accountJournal(id: string | null): Order[] {
  const stored = id ? loadState<Order[]>(accountJournalKey(id), []) : [];
  return Array.isArray(stored) ? stored : [];
}

function restore(raw: Partial<AppState>, id: string | null): AppState {
  const base = emptyAppState();
  const storedUser = raw.user && typeof raw.user === 'object' ? raw.user : base.user;
  const user: User = { ...base.user, id: id ?? '' };
  for (const key of ['fullName', 'email', 'phone', 'dateOfBirth', 'city', 'avatarInitial', 'avatarDataUrl', 'memberSince', 'profileSetupAddressId'] as const) {
    if (typeof storedUser[key] === 'string') user[key] = storedUser[key];
  }
  user.profileCompleted = storedUser.profileCompleted === true;
  user.emailVerified = storedUser.emailVerified === true;
  user.phoneVerified = storedUser.phoneVerified === true;
  if (['male', 'female', 'unspecified'].includes(storedUser.gender ?? '')) user.gender = storedUser.gender;
  if (['personal', 'address', 'complete'].includes(storedUser.profileSetupStep ?? '')) user.profileSetupStep = storedUser.profileSetupStep;
  const recordedOrders = Array.isArray(raw.orders) ? raw.orders : [];
  // Recognize the complete old design-preview fixture, never arbitrary purchases.
  // Its original data remains in the migration backup. User-created orders stay intact.
  const preview = [
    { id: '#MMG701234', grams: 0.5, amount: 3466 },
    { id: '#MMG689102', grams: 2, amount: 13864 },
    { id: '#MMG675310', grams: 0.25, amount: 1733 },
  ];
  const hasPreview = preview.every(seed => recordedOrders.some(order =>
    order.id === seed.id && order.grams === seed.grams && order.amount === seed.amount));
  const orders = hasPreview ? recordedOrders.filter(order => !preview.some(seed => seed.id === order.id)) : recordedOrders;
  // A missing old balance is recovered from its recorded digital ledger, never a seed.
  const ledgerBalance = orders.reduce((sum, order) => order.status === 'Delivered' && order.productType !== 'personalized-coin'
    ? sum + (order.type === 'Sell' ? -order.grams : order.grams) : sum, 0);
  return {
    ...base, ...raw, accountId: id,
    user,
    balanceGrams: Number.isFinite(raw.balanceGrams) && raw.balanceGrams! >= 0
      ? Math.max(0, raw.balanceGrams! - (hasPreview ? 2.35 : 0)) : Math.max(0, ledgerBalance),
    orders, cartItems: restoreCoinCart(raw.cartItems), coinDraft: restoreCoinDraft(raw.coinDraft),
    dashboardAccount: restoreDashboardAccount(raw.dashboardAccount), investments: restoreInvestmentState(raw.investments),
    savingsPlan: raw.savingsPlan ?? null, checkout: raw.checkout ?? null,
    demoWalletBalance: Number.isFinite(raw.demoWalletBalance) ? raw.demoWalletBalance! : base.demoWalletBalance,
  };
}

export function loadAccount(id: string): AppState | null {
  const raw = loadState<Partial<AppState> | null>(accountStateKey(id), null);
  if (!raw || raw.accountId !== id) return null;
  return recoverPaidOrders(restore(raw, id), accountJournal(id));
}

export function persistAccount(state: AppState, strict = false) {
  if (!state.accountId) {
    // Guest drafts cannot become the next user's account data.
    saveState('guestState', { ...state, otpState: null });
    return;
  }
  const reconciled = recoverPaidOrders(state, accountJournal(state.accountId));
  saveState(accountStateKey(state.accountId), {
    ...reconciled, isAuthenticated: false, isVerified: false, otpState: null,
  }, strict);
}

export function saveSession(state: AppState, previousAccountId?: string | null, strict = false) {
  const existing = loadState<Session | null>('session', null);
  // A stale tab logging out A must not overwrite a newer B session.
  if (previousAccountId && existing?.accountId && existing.accountId !== previousAccountId) return;
  const session: Session = {
    accountId: state.accountId, isAuthenticated: state.isAuthenticated,
    isVerified: state.isVerified, hasSeenOnboarding: state.hasSeenOnboarding, otpState: state.otpState,
  };
  saveState('session', session, strict);
}

/** Preserve legacy global data once, under its recorded owner only. Never adopt it on a new login. */
function migrateLegacy() {
  if (loadState<boolean>('accountMigrationV1', false)) return;
  const legacy = loadState<Partial<AppState> | null>('appState', null);
  if (legacy) {
    saveState('legacyAppStateBackup', legacy);
    const user = legacy.user;
    // Old phone signups retained the seed email. Prefer their supplied phone in that case.
    const phoneSignup = user?.email === 'arulselvanr@gmail.com' && user.phone && user.phone !== '+91 98765 43210';
    const owner = phoneSignup ? user!.phone : user?.email || user?.phone;
    if (owner) {
      const identity = accountIdentity(owner);
      const index = accountIndex();
      const id = index[identity] || user?.id || crypto.randomUUID();
      if (!loadAccount(id)) {
        const restored = restore({ ...legacy, cartItems: legacy.cartItems ?? loadState('cartItems', []) }, id);
        const journal = loadState<Order[]>('completedDemoOrders', []);
        saveState(accountJournalKey(id), Array.isArray(journal) ? journal : []);
        persistAccount(restored);
      }
      saveState('accountIndex', { ...index, [identity]: id });
      if (!loadState('session', null)) saveSession({ ...restore(legacy, id), otpState: legacy.otpState ?? null });
    }
  }
  // Original appState and journal remain as a recoverable backup; new code never reads them again.
  saveState('accountMigrationV1', true);
}

export function initialAccountState(): AppState {
  migrateLegacy();
  const session = loadState<Session | null>('session', null);
  const account = session?.accountId ? loadAccount(session.accountId) : null;
  const guest = restore(loadState<Partial<AppState>>('guestState', {}), null);
  return {
    ...(account ?? guest),
    accountId: account?.accountId ?? null,
    isAuthenticated: !!account && session?.isAuthenticated === true,
    isVerified: !!account && session?.isVerified === true,
    hasSeenOnboarding: session?.hasSeenOnboarding ?? guest.hasSeenOnboarding,
    otpState: session?.otpState ?? null,
  };
}

/** Email/phone resolves a local demo record. Its UUID owns all persistent data.
 * This is not authorization; a future backend must supply a verified account ID. */
export function verifiedAccount(otp: OtpState): AppState {
  const identifier = otp.destination.trim();
  const identity = accountIdentity(identifier);
  const index = accountIndex();
  const id = index[identity] || crypto.randomUUID();
  let account = loadAccount(id);
  if (!account) {
    const fullName = otp.fullName?.trim() || '';
    const user: User = {
      id, fullName, avatarInitial: fullName.charAt(0).toUpperCase() || 'G', profileCompleted: false, profileSetupStep: 'personal',
      email: otp.verificationMethod === 'email' ? identifier : '',
      phone: otp.verificationMethod === 'phone' ? identifier : '',
      memberSince: new Date().toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }),
    };
    account = { ...emptyAppState(), accountId: id, user };
    persistAccount(account, true);
  }
  saveState('accountIndex', { ...index, [identity]: id }, true);
  return { ...account, user: { ...account.user, [otp.verificationMethod === 'email' ? 'email' : 'phone']: identifier, [otp.verificationMethod === 'email' ? 'emailVerified' : 'phoneVerified']: true }, isAuthenticated: true, isVerified: true, hasSeenOnboarding: true, otpState: null };
}

export function resetCurrentAccount(state: AppState): AppState {
  if (!state.accountId) return emptyAppState();
  saveState(accountJournalKey(state.accountId), []);
  return { ...emptyAppState(), accountId: state.accountId, user: state.user,
    isAuthenticated: state.isAuthenticated, isVerified: state.isVerified, hasSeenOnboarding: true };
}
