import { ArrowRight } from 'lucide-react';
import { m } from 'framer-motion';
import { useMotionSettings } from '../motion/useMotionSettings';
import { revealVariants } from '../motion/MotionPresets';
import type { Order } from '../../types';
import { formatCurrency } from '../../data/goldData';
import { useMotionNavigate } from '../../hooks/useMotionNavigate';
export function PaymentSuccess({ orders }: { orders: Order[] }) {
  const navigate = useMotionNavigate();
  const order = orders[0];
  const { config, reduced } = useMotionSettings();
  const item = revealVariants(config, reduced);
  return <m.section data-motion-managed className="payment-status payment-panel" role="status" aria-live="polite" initial={reduced ? false : 'initial'} animate="visible" variants={{ initial: {}, visible: { transition: { staggerChildren: reduced ? 0 : config.stagger } } }}>
    <m.span className="payment-success-mark" variants={item}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><m.path d="m20 6-11 11-5-5" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : config.major, ease: config.ease }} /></svg></m.span>
    <m.h2 variants={item}>Payment Successful</m.h2><m.p variants={item}>Your gold journey has begun.</m.p><m.p variants={item} className="payment-demo-label">DEMO PAYMENT — NO REAL CHARGE</m.p>
    <m.dl variants={item}><div><dt>Transaction ID</dt><dd>{order.transactionId}</dd></div><div><dt>Payment Method</dt><dd>{order.paymentMethod}</dd></div><div><dt>Amount Paid (Demo)</dt><dd>{formatCurrency(orders.reduce((sum, entry) => sum + entry.amount, 0))}</dd></div></m.dl>
    <m.button variants={item} className="payment-gold-button motion-gold" onClick={() => navigate(`/order/success?transaction=${encodeURIComponent(order.transactionId!)}`)}>View Gold Receipt <ArrowRight size={19} /></m.button>
  </m.section>;
}
