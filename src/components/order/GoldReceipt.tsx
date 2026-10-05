import { Check, ShieldCheck } from 'lucide-react';
import type { Order } from '../../types';
import { BrandMark } from '../ui/Logo';
import { formatCurrency } from '../../data/goldData';
import { COIN_PURITIES } from '../../data/coinData';
import { COIN_DESIGNS, COIN_FONTS, COIN_SYMBOLS } from '../../data/coinDesignData';
import { getOccasion } from '../../data/occasionData';
import { ReceiptRow, ReceiptDivider } from './ReceiptRevealSection';

export function GoldReceiptHeader() {
  return <header className="gold-receipt-brand" data-rp-row><BrandMark size={42} /><strong>CUSTOM MY GOLD</strong><p>TURNING GOLD INTO YOUR FUTURE</p><h1>GOLD ORDER RECEIPT</h1><span>DEMO RECEIPT · NO REAL CHARGE</span></header>;
}
export function GoldReceiptProduct({ order }: { order: Order }) {
  const config = order.customization;
  return <div className="gold-receipt-product"><h2 data-rp-row>{order.productType === 'personalized-coin' ? 'PERSONALIZED GOLD COIN' : 'DIGITAL GOLD'}</h2><dl><ReceiptRow label="Order ID" mono>{order.id}</ReceiptRow>{config && <>
    <ReceiptRow label="Occasion">{getOccasion(config.occasion).label}</ReceiptRow>
    <ReceiptRow label="Front message">{config.front.message.trim() || 'Artwork only'}</ReceiptRow>
    <ReceiptRow label="Front design">{COIN_DESIGNS.find(item => item.id === config.front.design)?.label}</ReceiptRow>
    <ReceiptRow label="Front symbol">{COIN_SYMBOLS.find(item => item.id === config.front.symbol)?.label}</ReceiptRow>
    <ReceiptRow label="Front font">{COIN_FONTS.find(item => item.id === config.front.font)?.label}</ReceiptRow>
    <ReceiptRow label="Back message">{config.back.message.trim() || 'Artwork only'}</ReceiptRow>
    <ReceiptRow label="Back design">{COIN_DESIGNS.find(item => item.id === config.back.design)?.label}</ReceiptRow>
    <ReceiptRow label="Back symbol">{COIN_SYMBOLS.find(item => item.id === config.back.symbol)?.label}</ReceiptRow>
    <ReceiptRow label="Back font">{COIN_FONTS.find(item => item.id === config.back.font)?.label}</ReceiptRow>
    <ReceiptRow label="Presentation">{config.gift ? 'A gift for someone special' : 'Personal keepsake'}</ReceiptRow>
  </>}</dl><h3 data-rp-row>GOLD DETAILS</h3><dl>
    <ReceiptRow label="Metal">Gold</ReceiptRow><ReceiptRow label="Purity">{order.purity} · {COIN_PURITIES.find(item => item.id === order.purity)?.fineness}</ReceiptRow><ReceiptRow label="Weight">{order.grams} g</ReceiptRow><ReceiptRow label="Rate at purchase">{formatCurrency(order.pricingSnapshot?.pricePerGram ?? order.pricePerGram)}/g</ReceiptRow><ReceiptRow label="Gold Value">{formatCurrency(order.pricingSnapshot?.metalValue ?? order.amount)}</ReceiptRow><ReceiptRow label="Fulfillment">{order.status}</ReceiptRow>
  </dl></div>;
}
export function GoldReceipt({ orders }: { orders: Order[] }) {
  const first = orders[0];
  const total = orders.reduce((sum, order) => sum + order.amount, 0);
  const goldValue = orders.reduce((sum, order) => sum + (order.pricingSnapshot?.metalValue ?? order.amount), 0);
  return <><GoldReceiptHeader /><ReceiptDivider />
    <dl className="gold-receipt-order-info"><ReceiptRow label={orders.length > 1 ? 'Order IDs' : 'Order ID'} mono>{orders.map(order => order.id).join(', ')}</ReceiptRow><ReceiptRow label="Date">{first.createdAt ? new Date(first.createdAt).toLocaleString('en-IN') : first.date}</ReceiptRow><ReceiptRow label="Transaction ID" mono>{first.transactionId}</ReceiptRow></dl>
    <div className="gold-receipt-confirmed" data-rp-row><Check size={15} /> ORDER CONFIRMED</div><ReceiptDivider />
    {orders.map(order => <div key={order.id}><GoldReceiptProduct order={order} /><ReceiptDivider /></div>)}
    <h2 className="gold-receipt-section-title" data-rp-row>PRICE BREAKDOWN</h2><dl><ReceiptRow label="Gold Value">{formatCurrency(goldValue)}</ReceiptRow>{['Customization', 'Making Charges', 'Certification', 'Delivery & Taxes'].map(label => <ReceiptRow key={label} label={label}>Not included</ReceiptRow>)}</dl>
    <p className="gold-receipt-price-note" data-rp-row>This demo includes metal value only. Additional charges are not quoted or collected.</p><ReceiptDivider />
    <div className="gold-receipt-total" data-rp-row><p>TOTAL PAID <small>(DEMO)</small></p><strong>{formatCurrency(total)}</strong></div>
    <dl className="gold-receipt-payment"><ReceiptRow label="Payment Method">{first.paymentMethod ?? 'Demo payment'}</ReceiptRow><ReceiptRow label="Payment Status">Demo Paid · No real charge</ReceiptRow></dl>
    <footer className="gold-receipt-success" data-rp-row><span><ShieldCheck size={24} /></span><strong>GOLD ORDER CONFIRMED</strong><p>“Your story is now part<br />of your gold.”</p><small>TURNING GOLD INTO YOUR FUTURE</small></footer>
  </>;
}
