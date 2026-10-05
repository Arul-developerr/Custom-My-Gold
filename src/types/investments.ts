export type InvestmentKind = 'sip' | 'mutual-fund' | 'etf' | 'fd';
export type SIPFrequency = 'daily' | 'weekly' | 'monthly';
export interface SIPDraft { amount: string; frequency: SIPFrequency; months: number }
export interface FDDraft { amount: string; months: number }
export type InvestmentSelection =
  | ({ kind: 'sip' } & SIPDraft)
  | ({ kind: 'fd' } & FDDraft)
  | { kind: 'mutual-fund'; instrumentId: string; amount: string }
  | { kind: 'etf'; instrumentId: string; units: string };
export interface InvestmentSummary {
  title: string;
  amount: number;
  rows: { label: string; value: string }[];
  assumptions: string;
}
export interface InvestmentReview {
  id: string;
  selection: InvestmentSelection;
  createdAt: string;
}
export interface DemoInvestment extends InvestmentReview { confirmedAt: string }
export interface InvestmentState {
  sip: SIPDraft;
  fd: FDDraft;
  fundAmounts: Record<string, string>;
  etfUnits: Record<string, string>;
  review: InvestmentReview | null;
  confirmations: DemoInvestment[];
}
export interface DemoInstrument {
  id: string;
  name: string;
  category: 'Equity' | 'Debt' | 'Hybrid' | 'Gold';
  risk: 'Moderate' | 'High' | 'Very high';
  price: number;
  return1Y: number;
  minimum: number;
  overview: string;
  aum?: string;
  symbol?: string;
  change?: number;
  holdings?: string[];
}
