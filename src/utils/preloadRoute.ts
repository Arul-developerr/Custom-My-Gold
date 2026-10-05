/** Real imports only. The threshold in navigation never delays a ready page. */
const modules = import.meta.glob<Record<string, unknown>>('../pages/**/*.tsx');
type PageModule = Record<string, unknown>;
const loaded = new Map<string, PageModule>();
const pending = new Map<string, Promise<PageModule>>();
export function peekPageModule(name: string) { return loaded.get(name); }
export function loadPageModule(name: string): Promise<PageModule> {
  const ready = loaded.get(name);
  if (ready) return Promise.resolve(ready);
  const existing = pending.get(name);
  if (existing) return existing;
  const importer = modules[`../pages/${name}.tsx`];
  const request = importer ? importer().then(page => { loaded.set(name, page); return page; }) : Promise.reject(new Error(`Unknown page module: ${name}`));
  pending.set(name, request);
  return request;
}
const paths: Record<string, string> = {
  '/home': 'Home', '/prices': 'Prices', '/buy': 'BuyGold', '/buy/success': 'PurchaseSuccess', '/save': 'SaveGold', '/sell': 'SellGold',
  '/personalized-coin': 'PersonalizedCoin', '/craft': 'PersonalizedCoin', '/craft/preview': 'CraftPreview', '/craft/cart': 'CraftCart', '/checkout/payment': 'CheckoutPayment', '/order/success': 'OrderReceipt',
  '/invest': 'Invest', '/invest/buy-gold': 'BuyGold', '/invest/sip': 'GoldSIP', '/invest/fd': 'FixedDeposit', '/invest/mutual-funds': 'MutualFunds', '/invest/etf': 'ETFs',
  '/profile': 'Profile', '/profile/edit': 'EditProfile', '/profile/portfolio': 'profile/Portfolio', '/profile/transactions': 'profile/Transactions', '/profile/orders': 'profile/DashboardOrders',
  '/profile/saved-designs': 'profile/SavedDesigns', '/profile/payment-methods': 'profile/PaymentMethods', '/profile/addresses': 'profile/Addresses', '/profile/settings': 'profile/Settings', '/profile/savings': 'profile/Savings',
  '/notifications': 'profile/Notifications', '/help': 'HelpSupport', '/help/contact': 'ContactSupport', '/policies': 'TermsPolicies', '/orders': 'Orders',
};
export function preloadRoute(path: string): Promise<unknown> | null {
  const pathname = path.split(/[?#]/)[0];
  const module = paths[pathname] ?? (pathname.endsWith('/review') && pathname.startsWith('/invest/') ? 'InvestmentReview' : pathname.startsWith('/invest/mutual-funds/') ? 'MutualFunds' : pathname.startsWith('/invest/etf/') ? 'ETFs' : pathname.startsWith('/profile/transactions/') ? 'profile/TransactionDetails' : pathname.startsWith('/profile/orders/') ? 'profile/DashboardOrderDetails' : pathname.startsWith('/orders/') ? 'OrderDetail' : null);
  return module ? loadPageModule(module) : null;
}
