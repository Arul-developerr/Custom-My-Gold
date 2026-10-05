import { FD_DEMO_RATE, FD_MINIMUM, FD_TENURES, MAX_DEMO_AMOUNT, SIP_FREQUENCIES, SIP_TENURES, getInstrument } from '../data/investmentProducts';
import { getInvestmentQuote } from '../data/investmentData';
import type { DemoInvestment, InvestmentReview, InvestmentSelection, InvestmentState, InvestmentSummary, SIPDraft, FDDraft } from '../types/investments';

export const investmentMoney = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(value);
export const tenureLabel = (months: number) => months < 12 ? `${months} months` : `${months / 12} year${months === 12 ? '' : 's'}`;
export const defaultInvestmentState = (): InvestmentState => ({ sip: { amount: '1000', frequency: 'monthly', months: 12 }, fd: { amount: '50000', months: 12 }, fundAmounts: {}, etfUnits: {}, review: null, confirmations: [] });

export function amountError(raw: string, minimum: number, units = false): string | null {
  if (typeof raw !== 'string' || !raw.trim()) return units ? 'Enter the number of units.' : 'Enter an amount.';
  if (!(units ? /^\d+$/ : /^\d+(\.\d{1,2})?$/).test(raw.trim())) return units ? 'Enter a whole number of units.' : 'Enter a valid amount with up to two decimal places.';
  const value = Number(raw);
  if (!Number.isFinite(value) || value < minimum) return `Minimum ${units ? `${minimum} unit` : investmentMoney(minimum)}.`;
  if (value > (units ? 100000 : MAX_DEMO_AMOUNT)) return `Maximum ${units ? '100,000 units' : investmentMoney(MAX_DEMO_AMOUNT)} for this demo.`;
  return null;
}
export function calculateSIP(draft: SIPDraft) {
  const installments = draft.frequency === 'daily' ? draft.months * 30 : draft.frequency === 'weekly' ? Math.ceil(draft.months * 52 / 12) : draft.months;
  const total = Math.round(Number(draft.amount) * installments * 100) / 100;
  const rate = getInvestmentQuote('gold').pricePerGram;
  return { installments, total, grams: total / rate, rate };
}
export function calculateFD(draft: FDDraft) {
  const principal = Number(draft.amount);
  const interest = Math.round(principal * FD_DEMO_RATE / 100 * draft.months / 12 * 100) / 100;
  return { principal, interest, maturity: principal + interest };
}
export function selectionError(selection: InvestmentSelection): string | null {
  if (selection.kind === 'sip') {
    const frequency = SIP_FREQUENCIES.find(item => item.id === selection.frequency);
    if (!frequency || !SIP_TENURES.includes(selection.months)) return 'Choose a valid SIP frequency and tenure.';
    return amountError(selection.amount, frequency.minimum);
  }
  if (selection.kind === 'fd') return FD_TENURES.includes(selection.months) ? amountError(selection.amount, FD_MINIMUM) : 'Choose a valid deposit tenure.';
  const instrument = getInstrument(selection.kind, selection.instrumentId);
  if (!instrument) return 'This demo product could not be found.';
  return selection.kind === 'etf' ? amountError(selection.units, 1, true) : amountError(selection.amount, instrument.minimum);
}
export function summarizeInvestment(selection: InvestmentSelection): InvestmentSummary {
  const error = selectionError(selection);
  if (error) throw new Error(error);
  if (selection.kind === 'sip') {
    const result = calculateSIP(selection);
    return { title: 'Gold SIP', amount: result.total, rows: [
      { label: 'Contribution', value: investmentMoney(Number(selection.amount)) }, { label: 'Frequency', value: selection.frequency },
      { label: 'Tenure', value: tenureLabel(selection.months) }, { label: 'Illustrative installments', value: String(result.installments) },
      { label: 'Total contributions', value: investmentMoney(result.total) }, { label: 'Estimated gold', value: `${result.grams.toFixed(4)} g` },
      { label: 'Static reference price', value: `${investmentMoney(result.rate)}/g` },
    ], assumptions: '30 days per month; 52 weeks per year (rounded up to whole installments). Price held constant. Taxes, charges and price movements excluded. No automatic purchases or mandate.' };
  }
  if (selection.kind === 'fd') {
    const result = calculateFD(selection);
    return { title: 'FD illustration', amount: result.principal, rows: [
      { label: 'Principal', value: investmentMoney(result.principal) }, { label: 'Tenure', value: tenureLabel(selection.months) },
      { label: 'Demo annual rate', value: `${FD_DEMO_RATE}%` }, { label: 'Estimated interest', value: investmentMoney(result.interest) },
      { label: 'Estimated maturity', value: investmentMoney(result.maturity) },
    ], assumptions: 'Simple interest: principal × annual rate × years. No compounding, taxes or early withdrawal charges modeled. No bank offer or deposit is created.' };
  }
  const instrument = getInstrument(selection.kind, selection.instrumentId)!;
  const units = selection.kind === 'etf' ? Number(selection.units) : Number(selection.amount) / instrument.price;
  const amount = selection.kind === 'etf' ? Math.round(units * instrument.price * 100) / 100 : Number(selection.amount);
  return { title: instrument.name, amount, rows: [
    { label: 'Product', value: selection.kind === 'etf' ? 'Demo ETF' : 'Demo mutual fund' }, { label: 'Category', value: instrument.category },
    { label: 'Risk', value: instrument.risk }, { label: selection.kind === 'etf' ? 'Static unit price' : 'Static NAV', value: investmentMoney(instrument.price) },
    { label: selection.kind === 'etf' ? 'Units' : 'Estimated units', value: selection.kind === 'etf' ? String(units) : units.toFixed(4) },
    { label: 'Demo investment amount', value: investmentMoney(amount) },
  ], assumptions: 'Fictional product and static price. Fees, taxes, spreads and execution costs are not modeled. No units are purchased or allotted; historical demo performance does not predict returns.' };
}
export function createInvestmentReview(selection: InvestmentSelection): InvestmentReview {
  summarizeInvestment(selection);
  return { id: crypto.randomUUID(), selection: { ...selection }, createdAt: new Date().toISOString() };
}
export function confirmInvestment(state: InvestmentState, id: string): InvestmentState {
  if (state.confirmations.some(record => record.id === id)) return state;
  if (state.review?.id !== id) throw new Error('This review is no longer current. Please configure your investment again.');
  summarizeInvestment(state.review.selection);
  return { ...state, confirmations: [{ ...state.review, confirmedAt: new Date().toISOString() }, ...state.confirmations].slice(0, 50) };
}
const object = (value: unknown): Record<string, unknown> => value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
function restoreReview(raw: unknown): InvestmentReview | null {
  const value = object(raw);
  const selection = object(value.selection);
  if (!['sip', 'fd', 'mutual-fund', 'etf'].includes(String(selection.kind)) || typeof value.id !== 'string' || !value.id || typeof value.createdAt !== 'string' || !Number.isFinite(Date.parse(value.createdAt))) return null;
  try { summarizeInvestment(selection as unknown as InvestmentSelection); } catch { return null; }
  return { id: value.id, createdAt: value.createdAt, selection: { ...selection } as unknown as InvestmentSelection };
}
export function restoreInvestmentState(raw: unknown): InvestmentState {
  const defaults = defaultInvestmentState();
  const value = object(raw), sip = object(value.sip), fd = object(value.fd);
  const strings = (rawMap: unknown) => Object.fromEntries(Object.entries(object(rawMap)).filter(([, entry]) => typeof entry === 'string' && entry.length <= 32)) as Record<string, string>;
  const confirmations: DemoInvestment[] = [];
  if (Array.isArray(value.confirmations)) for (const entry of value.confirmations.slice(0, 50)) {
    const review = restoreReview(entry), date = object(entry).confirmedAt;
    if (review && typeof date === 'string' && Number.isFinite(Date.parse(date)) && !confirmations.some(record => record.id === review.id)) confirmations.push({ ...review, confirmedAt: date });
  }
  return {
    sip: { amount: typeof sip.amount === 'string' && sip.amount.length <= 32 ? sip.amount : defaults.sip.amount, frequency: SIP_FREQUENCIES.some(item => item.id === sip.frequency) ? sip.frequency as SIPDraft['frequency'] : defaults.sip.frequency, months: SIP_TENURES.includes(Number(sip.months)) ? Number(sip.months) : defaults.sip.months },
    fd: { amount: typeof fd.amount === 'string' && fd.amount.length <= 32 ? fd.amount : defaults.fd.amount, months: FD_TENURES.includes(Number(fd.months)) ? Number(fd.months) : defaults.fd.months },
    fundAmounts: strings(value.fundAmounts), etfUnits: strings(value.etfUnits), review: restoreReview(value.review), confirmations,
  };
}
