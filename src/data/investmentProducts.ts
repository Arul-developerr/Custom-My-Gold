import type { DemoInstrument, SIPFrequency } from '../types/investments';

// Fictional fixtures. These values have no provider, exchange or market-feed connection.
export const SIP_FREQUENCIES: { id: SIPFrequency; label: string; minimum: number; unit: string }[] = [
  { id: 'daily', label: 'Daily', minimum: 50, unit: 'day' },
  { id: 'weekly', label: 'Weekly', minimum: 350, unit: 'week' },
  { id: 'monthly', label: 'Monthly', minimum: 1000, unit: 'month' },
];
export const SIP_AMOUNTS = [100, 500, 1000, 2000, 5000];
export const SIP_TENURES = [6, 12, 24, 36, 60];
export const FD_TENURES = [6, 12, 24, 36, 60];
export const FD_DEMO_RATE = 7;
export const FD_MINIMUM = 1000;
export const FD_AMOUNTS = [10000, 25000, 50000, 100000];
export const FUND_AMOUNTS = [500, 1000, 2000, 5000];
export const ETF_UNIT_PRESETS = [1, 5, 10, 25];
export const INSTRUMENT_CHART_RANGES = ['1W', '1M', '1Y', 'ALL'];
export const MAX_DEMO_AMOUNT = 10000000;
export const DEMO_DISCLOSURE = 'Frontend demo only. No payment, mandate, deposit or investment is executed. Figures are illustrative; returns are not guaranteed.';
export const DEMO_FUNDS: DemoInstrument[] = [
  { id: 'equity-growth', name: 'CMG Demo Equity Growth', category: 'Equity', risk: 'Very high', price: 48.25, return1Y: 12.4, minimum: 500, aum: '₹240 Cr', overview: 'A fictional diversified equity portfolio used to explore a one-time investment journey.' },
  { id: 'balanced-opportunities', name: 'CMG Demo Balanced Opportunities', category: 'Hybrid', risk: 'High', price: 32.8, return1Y: 8.6, minimum: 1000, aum: '₹180 Cr', overview: 'A fictional combination of equity and debt assets, created for this demo.' },
  { id: 'debt-income', name: 'CMG Demo Debt Income', category: 'Debt', risk: 'Moderate', price: 21.65, return1Y: 6.2, minimum: 500, aum: '₹320 Cr', overview: 'A fictional debt portfolio illustrating a different risk profile. Capital and returns are not guaranteed.' },
  { id: 'equity-focus', name: 'CMG Demo Equity Focus', category: 'Equity', risk: 'Very high', price: 64.1, return1Y: 14.8, minimum: 1000, aum: '₹95 Cr', overview: 'A fictional concentrated equity portfolio for comparing investment styles.' },
];
export const DEMO_ETFS: DemoInstrument[] = [
  { id: 'gold-track', name: 'CMG Demo Gold ETF', category: 'Gold', risk: 'High', symbol: 'DEMOGOLD', price: 82.4, change: 0.62, return1Y: 10.8, minimum: 1, overview: 'A fictional ETF illustrating gold-linked exposure through units. This is not a gold purchase or an exchange listing.', holdings: ['Illustrative gold exposure: 95%', 'Illustrative cash: 5%'] },
  { id: 'equity-index', name: 'CMG Demo Equity ETF', category: 'Equity', risk: 'Very high', symbol: 'DEMOEQ', price: 245.6, change: -0.35, return1Y: 11.3, minimum: 1, overview: 'A fictional broad equity basket. Prices and performance are static demo values.', holdings: ['Illustrative equity basket: 98%', 'Illustrative cash: 2%'] },
  { id: 'bond-basket', name: 'CMG Demo Bond ETF', category: 'Debt', risk: 'Moderate', symbol: 'DEMOBOND', price: 108.75, change: 0.12, return1Y: 5.9, minimum: 1, overview: 'A fictional bond basket for exploring the ETF experience. No trade is placed.', holdings: ['Illustrative bond basket: 97%', 'Illustrative cash: 3%'] },
];
export const INVESTMENT_PRODUCTS = [
  { id: 'gold', title: 'Digital Gold', description: 'Explore a one-time gold purchase.', to: '/invest/buy-gold', image: '/home/gold-bars.jpg', caption: 'A tangible beginning' },
  { id: 'sip', title: 'Gold SIP', description: 'A small habit. A meaningful future.', to: '/invest/sip', image: '/home/savings-jar.jpg', caption: 'Build regularly' },
  { id: 'funds', title: 'Mutual Funds', description: 'Discover different investment styles.', to: '/invest/mutual-funds', image: '/home/hero-gold.jpg', caption: 'Explore diversification' },
  { id: 'etf', title: 'ETF', description: 'Explore a portfolio through units.', to: '/invest/etf', image: '/home/home-savings-growth.jpg', caption: 'Broaden your view' },
  { id: 'fd', title: 'FD', description: 'Illustrate a deposit over time.', to: '/invest/fd', image: '/home/savings-jar.jpg', caption: 'Plan ahead' },
];
export const getInstrument = (kind: 'mutual-fund' | 'etf', id: string) => (kind === 'etf' ? DEMO_ETFS : DEMO_FUNDS).find(item => item.id === id);
