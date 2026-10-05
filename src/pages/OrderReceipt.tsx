import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Download, Printer } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { useReceiptReveal } from '../hooks/useReceiptReveal';
import { PageLayout } from '../components/layout/PageLayout';
import { GoldReceipt } from '../components/order/GoldReceipt';
import { downloadReceipt } from '../components/order/downloadReceipt';
import type { Order } from '../types';
import '../components/order/gold-receipt.css';

function AnimatedOrderReceipt({ orders, transaction }: { orders: Order[]; transaction: string }) {
  const navigate = useMotionNavigate();
  const { paperRef, ready } = useReceiptReveal(transaction);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState(false);
  const downloadLock = useRef(false);
  const orderPath = `/orders/${orders[0].id.replace('#', '')}`;
  const download = async () => {
    if (!paperRef.current || downloadLock.current) return;
    downloadLock.current = true; setDownloading(true); setError('');
    try { await downloadReceipt(paperRef.current, transaction); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Please try downloading your receipt again.'); }
    finally { downloadLock.current = false; setDownloading(false); }
  };
  return <div className="gold-receipt-page"><PageLayout noPadding showNav={false} customHeader={<header className="gold-receipt-navigation"><button onClick={() => navigate(orderPath)}><ArrowLeft size={17} /> Order Details</button><span>YOUR GOLD STORY</span></header>}>
    <div className="gold-receipt-stage"><div className="gold-receipt-rail" aria-hidden="true"><span /><i /></div>
      <article className="gold-receipt-paper" ref={paperRef} aria-label="Gold Order Receipt"><GoldReceipt orders={orders} /></article>
    </div>
    <div className={`gold-receipt-actions ${ready ? 'is-ready' : ''}`} inert={!ready} aria-hidden={!ready}>
      <button className="gold-receipt-primary motion-gold" onClick={() => navigate(orderPath)}>View Order <ArrowRight size={18} /></button>
      <button className="gold-receipt-download" disabled={downloading} onClick={() => void download()}><Download size={17} />{downloading ? 'Preparing receipt…' : 'Download Receipt'}</button>
      <p>HTML document · Saved order details, ready to keep</p>
      <button className="gold-receipt-text-action" onClick={() => window.print()}><Printer size={15} /> Print / Save as PDF</button>
      <button className="gold-receipt-text-action" onClick={() => navigate('/home')}>Continue Shopping <ArrowRight size={16} /></button>
      {error && <p className="gold-receipt-download-error" role="alert">{error}</p>}
    </div>
    <p className="gold-receipt-sr" role="status" aria-live="polite">{ready ? 'Gold receipt ready. Your saved order and payment details are displayed.' : 'Revealing your gold order receipt.'}</p>
  </PageLayout></div>;
}
export function OrderReceipt() {
  const [params] = useSearchParams();
  const { orders } = useApp();
  const navigate = useMotionNavigate();
  const transaction = params.get('transaction');
  const purchased = transaction ? orders.filter(order => order.transactionId === transaction) : [];
  if (!transaction || !purchased.length) return <div className="gold-receipt-page"><PageLayout noPadding showNav={false} customHeader={<header className="gold-receipt-navigation"><button onClick={() => navigate('/orders')}><ArrowLeft size={17} /> Back to Orders</button></header>}><div className="gold-receipt-empty"><h1>Order not found</h1><p>Open your receipt from a completed order.</p><button className="gold-receipt-primary" onClick={() => navigate('/orders')}>Back to Orders <ArrowRight size={18} /></button></div></PageLayout></div>;
  return <AnimatedOrderReceipt key={transaction} transaction={transaction} orders={purchased} />;
}
