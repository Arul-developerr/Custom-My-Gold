import type { ReactNode } from 'react';
export function ReceiptRow({ label, children, mono = false }: { label: string; children: ReactNode; mono?: boolean }) {
  return <div className="gold-receipt-row" data-rp-row><dt>{label}</dt><span className="gold-receipt-leader" aria-hidden="true" /><dd className={mono ? 'receipt-mono' : undefined}>{children}</dd></div>;
}
export function ReceiptDivider() { return <div className="gold-receipt-rule" data-rp-row aria-hidden="true" />; }
