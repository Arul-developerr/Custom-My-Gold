import { useRef, useState } from 'react';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { EMPTY_PAYMENT_FIELDS, type PaymentFields, type PaymentMethod } from '../types/payment';
import { paymentErrors, processDemoPayment } from '../services/demoPaymentService';
import { PaymentLayout } from '../components/payment/PaymentLayout';
import { PaymentMethodSelector } from '../components/payment/PaymentMethodSelector';
import { UPIPaymentForm, CardPaymentForm, NetBankingForm, DemoWallet } from '../components/payment/PaymentForms';
import { PaymentSummary } from '../components/payment/PaymentSummary';
import { PaymentProcessing } from '../components/payment/PaymentProcessing';
import { PaymentSuccess } from '../components/payment/PaymentSuccess';
import { formatCurrency } from '../data/goldData';
import { addressText, deliveryAddresses } from '../utils/profileSetup';
import { Swap } from '../components/motion/Swap';

export function CheckoutPayment() {
  const { checkout, orders, demoWalletBalance, completeDemoPayment, dashboardAccount, selectDeliveryAddress } = useApp();
  const navigate = useMotionNavigate();
  const [method, setMethod] = useState<PaymentMethod>('UPI');
  const [fields, setFields] = useState<PaymentFields>({ ...EMPTY_PAYMENT_FIELDS });
  const [touched, setTouched] = useState<Partial<Record<keyof PaymentFields, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'processing' | 'failed'>('idle');
  const [failure, setFailure] = useState('');
  const submitting = useRef(false);
  const savedOrders = checkout?.completedTransactionId ? orders.filter(order => order.transactionId === checkout.completedTransactionId) : [];
  const backTo = checkout?.items[0]?.product === 'digital-gold' ? '/buy' : '/craft/cart';
  const errors = paymentErrors(method, fields, checkout?.total ?? 0, demoWalletBalance);
  const physical = checkout?.items.some(item => item.product === 'personalized-coin');
  const addresses = deliveryAddresses(dashboardAccount.addresses);
  const delivery = addresses.find(address => address.id === checkout?.deliveryAddressId);
  const valid = Object.keys(errors).length === 0 && (!physical || !!delivery);
  const visibleErrors = Object.fromEntries(Object.entries(errors).filter(([key]) => touched[key as keyof PaymentFields]));
  const onChange = (key: keyof PaymentFields, value: string) => setFields(current => ({ ...current, [key]: value }));
  const pay = async () => {
    if (!checkout || !valid || submitting.current || savedOrders.length) return;
    submitting.current = true; setStatus('processing'); setFailure('');
    const simulateFailure = method === 'UPI' && fields.upi.trim().toLowerCase() === 'fail@demo';
    // No credential fields cross the service boundary or enter persisted app state.
    setFields({ ...EMPTY_PAYMENT_FIELDS }); setTouched({});
    try {
      const result = await processDemoPayment({ attemptId: crypto.randomUUID(), checkoutId: checkout.id, amount: checkout.total, paymentMethod: method, simulateFailure });
      completeDemoPayment(result);
      setStatus('idle');
    } catch (cause) { setFailure(cause instanceof Error ? cause.message : 'Please try the demo payment again.'); setStatus('failed'); submitting.current = false; }
  };
  return <PaymentLayout backTo={backTo} title={savedOrders.length ? 'A new chapter begins.' : 'Complete your gold story.'}>
    {!checkout ? <section className="payment-panel payment-empty"><h2>No purchase to pay for</h2><p>Review a coin in your cart or choose a digital gold amount first.</p><button className="payment-gold-button" onClick={() => navigate('/craft/cart')}>Go to Cart <ArrowRight size={18} /></button><button className="payment-text-button" onClick={() => navigate('/buy')}>Explore Digital Gold</button></section> : savedOrders.length ? <PaymentSuccess orders={savedOrders} /> : <>
      <p className="payment-subtitle">Thoughtfully chosen. Simply completed.</p><p className="payment-demo-label">DEMO PAYMENT — NO REAL CHARGE</p>
      {status === 'processing' ? <PaymentProcessing /> : <>
        <PaymentSummary session={checkout} />
        {physical && <section className="payment-panel" aria-label="Delivery address"><h2 className="font-display text-xl mb-3">Delivery address</h2>{addresses.length ? <label className="block">Saved address<select className="w-full rounded-xl border border-line-200 p-3 mt-2 bg-cream-100" value={delivery?.id ?? ''} onChange={event => selectDeliveryAddress(event.target.value)}><option value="" disabled>Choose a delivery address</option>{addresses.map(address => <option key={address.id} value={address.id}>{address.label} · {address.city} · {address.postalCode}</option>)}</select></label> : <p>Add a complete delivery address before paying.</p>}{delivery && <p className="mt-3 text-sm">{delivery.name}<br />{addressText(delivery)}</p>}<button className="payment-text-button mt-3" onClick={() => navigate('/profile/addresses')}>Manage addresses</button></section>}
        <section className="payment-panel"><PaymentMethodSelector selected={method} disabled={false} onChange={next => { setMethod(next); setTouched({}); }} /><Swap className="payment-details" stateKey={method}>{method === 'UPI' ? <UPIPaymentForm fields={fields} onChange={onChange} onBlur={key => setTouched(current => ({ ...current, [key]: true }))} errors={visibleErrors} disabled={false} /> : method === 'Card' ? <CardPaymentForm fields={fields} onChange={onChange} onBlur={key => setTouched(current => ({ ...current, [key]: true }))} errors={visibleErrors} disabled={false} /> : method === 'Net Banking' ? <NetBankingForm fields={fields} onChange={onChange} onBlur={key => setTouched(current => ({ ...current, [key]: true }))} errors={visibleErrors} disabled={false} /> : <DemoWallet amount={checkout.total} balance={demoWalletBalance} />}</Swap></section>
        {status === 'failed' && <section className="payment-failure" role="alert"><h2>Payment Failed</h2><p>{failure}</p><p>Choose a method and enter new demo details to retry.</p></section>}
      </>}
      <div className="payment-action"><button className="payment-gold-button motion-gold" disabled={!valid || status === 'processing'} onClick={() => void pay()}>{status === 'processing' ? 'Processing demo payment…' : `Pay ${formatCurrency(checkout.total)}`}<ArrowRight size={19} /></button><p><LockKeyhole size={12} /> Secure Demo Payment</p><small>Frontend demonstration only. No real payment gateway.</small></div>
    </>}
  </PaymentLayout>;
}
