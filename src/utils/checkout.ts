import type { DashboardAccountState } from '../types/dashboard';
import { deliveryAddresses } from './profileSetup';
import type { Order } from '../types';
import type { CheckoutSession, DemoPaymentResult } from '../types/payment';
import { calculateCoinPrice, coinValidation, getCoinRate, type CoinCartItem } from '../data/coinData';

export function coinCheckout(items: CoinCartItem[]): CheckoutSession {
  if (!items.length) throw new Error('Your cart is empty. Add a keepsake to continue.');
  const createdAt = new Date().toISOString();
  const snapshot = items.map(item => {
    const invalid = coinValidation(item);
    if (invalid) throw new Error(invalid);
    const total = calculateCoinPrice(item.weight, item.purity);
    return { id: item.id, product: 'personalized-coin' as const,
      pricing: { pricePerGram: getCoinRate(item.purity), grams: item.weight, purity: item.purity, metal: 'gold' as const, metalValue: total, total, capturedAt: createdAt, excludesAdditionalCharges: true as const },
      customization: { type: item.type, occasion: item.occasion, front: { ...item.front }, back: { ...item.back }, weight: item.weight, purity: item.purity, gift: item.gift } };
  });
  return { id: crypto.randomUUID(), items: snapshot, total: snapshot.reduce((sum, item) => sum + item.pricing.total, 0), createdAt };
}
export function digitalGoldCheckout(amount: number, grams: number, rate: number): CheckoutSession {
  if (![amount, grams, rate].every(Number.isFinite) || amount < 1 || grams < .0001 || rate <= 0) throw new Error('Review your digital gold amount before continuing.');
  const createdAt = new Date().toISOString();
  return { id: crypto.randomUUID(), total: amount, createdAt, items: [{ id: crypto.randomUUID(), product: 'digital-gold', pricing: { metal: 'gold', purity: '24K', grams, pricePerGram: rate, metalValue: amount, total: amount, capturedAt: createdAt, excludesAdditionalCharges: true } }] };
}

/** Pure commit calculation. A completed checkout or repeated transaction returns the saved orders. */
export function settleCheckout(state: { checkout: CheckoutSession | null; orders: Order[]; cartItems: CoinCartItem[]; balanceGrams: number; demoWalletBalance: number; dashboardAccount: DashboardAccountState }, result: DemoPaymentResult) {
  const duplicate = state.orders.filter(order => order.transactionId === result.transactionId || order.checkoutId === result.checkoutId);
  if (duplicate.length) return { orders: duplicate, next: state };
  const session = state.checkout;
  if (!session || session.id !== result.checkoutId || session.completedTransactionId || result.success !== true || result.amount !== session.total) throw new Error('The checkout changed. Review your purchase before trying again.');
  if (result.paymentMethod === 'Demo Wallet' && state.demoWalletBalance < session.total) throw new Error('Insufficient demo wallet balance. Choose another demo payment method.');
  const address = deliveryAddresses(state.dashboardAccount.addresses).find(item => item.id === session.deliveryAddressId);
  if (session.items.some(item => item.product === 'personalized-coin') && !address) throw new Error('Choose a saved delivery address before paying.');
  const created: Order[] = session.items.map(item => ({
    id: `#CMG-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, type: 'Buy', purity: item.pricing.purity,
    grams: item.pricing.grams, amount: item.pricing.total, pricePerGram: item.pricing.pricePerGram,
    status: item.product === 'personalized-coin' ? 'Processing' : 'Delivered', date: new Date(result.paidAt).toLocaleString('en-IN'),
    productType: item.product, metal: item.pricing.metal, customization: item.customization ? { ...item.customization, front: { ...item.customization.front }, back: { ...item.customization.back } } : undefined,
    transactionId: result.transactionId, checkoutId: session.id, createdAt: result.paidAt, paymentStatus: 'demo-paid', paymentMethod: result.paymentMethod, pricingSnapshot: { ...item.pricing },
    deliveryAddress: item.product === 'personalized-coin' && address ? { ...address } : undefined,
    purchasedCartItemId: item.product === 'personalized-coin' ? item.id : undefined,
  }));
  const purchased = new Set(session.items.filter(item => item.product === 'personalized-coin').map(item => item.id));
  const digitalGrams = session.items.filter(item => item.product === 'digital-gold').reduce((sum, item) => sum + item.pricing.grams, 0);
  return { orders: created, next: { ...state, checkout: { ...session, completedTransactionId: result.transactionId }, orders: [...created, ...state.orders], cartItems: state.cartItems.filter(item => !purchased.has(item.id)), balanceGrams: Math.round((state.balanceGrams + digitalGrams) * 10000) / 10000, demoWalletBalance: result.paymentMethod === 'Demo Wallet' ? Math.round((state.demoWalletBalance - session.total) * 100) / 100 : state.demoWalletBalance } };
}

/** Recover completed purchases if a stale tab saves its older app-state snapshot. */
export function recoverPaidOrders<T extends { checkout: CheckoutSession | null; orders: Order[]; cartItems: CoinCartItem[]; balanceGrams: number; demoWalletBalance: number }>(state: T, journal: Order[]): T {
  const known = new Set(state.orders.map(order => order.id));
  const missing = journal.filter(order => !known.has(order.id));
  const purchased = new Set(journal.map(order => order.purchasedCartItemId).filter(Boolean));
  const completed = journal.find(order => order.checkoutId === state.checkout?.id);
  const cartItems = state.cartItems.filter(item => !purchased.has(item.id));
  const checkout = completed && state.checkout && state.checkout.completedTransactionId !== completed.transactionId ? { ...state.checkout, completedTransactionId: completed.transactionId } : state.checkout;
  if (!missing.length && cartItems.length === state.cartItems.length && checkout === state.checkout) return state;
  return { ...state, orders: [...missing, ...state.orders], cartItems, checkout,
    balanceGrams: Math.round((state.balanceGrams + missing.filter(order => order.productType === 'digital-gold').reduce((sum, order) => sum + order.grams, 0)) * 10000) / 10000,
    demoWalletBalance: Math.round((state.demoWalletBalance - missing.filter(order => order.paymentMethod === 'Demo Wallet').reduce((sum, order) => sum + order.amount, 0)) * 100) / 100,
  };
}
