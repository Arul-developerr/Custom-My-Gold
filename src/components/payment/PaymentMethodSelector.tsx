import { Building2, CreditCard, Smartphone, Wallet } from 'lucide-react';
import type { PaymentMethod } from '../../types/payment';
const options = [
  { id: 'UPI', icon: Smartphone, text: 'Instant, effortless payment' },
  { id: 'Card', icon: CreditCard, text: 'Credit or debit card' },
  { id: 'Net Banking', icon: Building2, text: 'Pay through your bank' },
  { id: 'Demo Wallet', icon: Wallet, text: 'Your complimentary demo balance' },
] as const;
export function PaymentMethodSelector({ selected, onChange, disabled }: { selected: PaymentMethod; onChange: (method: PaymentMethod) => void; disabled: boolean }) {
  return <fieldset className="payment-methods"><legend>How would you like to pay?</legend>{options.map(({ id, icon: Icon, text }) => <label key={id} className={selected === id ? 'selected' : ''}><Icon size={21} aria-hidden="true" /><span><strong>{id}</strong><small>{text}</small></span><input type="radio" name="payment-method" value={id} checked={selected === id} disabled={disabled} onChange={() => onChange(id)} /></label>)}</fieldset>;
}
