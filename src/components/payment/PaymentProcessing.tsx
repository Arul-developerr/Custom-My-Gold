import { BrandMark } from '../ui/Logo';
export function PaymentProcessing() {
  return <section className="payment-status payment-panel" role="status" aria-live="polite"><BrandMark size={52} /><h2>Processing your payment…</h2><p>A quiet moment for your next chapter.</p><div className="payment-progress" aria-hidden="true"><span /></div><small>Demo payment · no real charge</small></section>;
}
