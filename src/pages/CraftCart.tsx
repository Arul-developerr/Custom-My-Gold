import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { AnimatedCount } from '../components/motion/AnimatedCount';
import { useMotionSettings } from '../components/motion/useMotionSettings';
import { ArrowLeft, ArrowRight, PencilLine, ShoppingBag, Trash2 } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { MobileHeader } from '../components/home/MobileHeader';
import { CoinPreview } from '../components/craft/CoinPreview';
import { CoinConfigurationDetails } from '../components/craft/CoinConfigurationDetails';
import { CraftDialog } from '../components/craft/CraftDialog';
import { useApp } from '../context/AppContext';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { calculateCoinPrice, coinValidation, type CoinCartItem } from '../data/coinData';
import { formatCurrency } from '../data/goldData';
import '../components/home/home.css';
import '../components/craft/craft.css';
export function CraftCart() {
  const { cartItems, setCoinDraft, removeCoinFromCart, beginCoinCheckout } = useApp();
  const navigate = useMotionNavigate();
  const location = useLocation();
  const { config, reduced } = useMotionSettings();
  const [confirmation, setConfirmation] = useState(() => {
    const value = (location.state as { cartConfirmation?: unknown } | null)?.cartConfirmation;
    return typeof value === 'string' ? value : '';
  });
  useEffect(() => { if (!confirmation) return; const timer = setTimeout(() => setConfirmation(''), 3000); return () => clearTimeout(timer); }, [confirmation]);
  const confirm = useRef<HTMLDialogElement>(null), submitting = useRef(false);
  const [error, setError] = useState('');
  const total = cartItems.reduce((sum, item) => sum + calculateCoinPrice(item.weight, item.purity), 0);
  const invalid = cartItems.map(coinValidation).find(Boolean);
  const edit = (item: CoinCartItem) => {
    setCoinDraft(current => ({ ...current, occasion: item.occasion, customizations: { ...current.customizations, [item.occasion]: { front: { ...item.front }, back: { ...item.back } } }, purity: item.purity, weight: item.weight, gift: item.gift, side: 'front', editingCartId: item.id }));
    navigate('/personalized-coin');
  };
  const placeOrder = () => {
    if (submitting.current) return;
    submitting.current = true;
    try {
      beginCoinCheckout();
      confirm.current?.close(); navigate('/checkout/payment');
    } catch (cause) { submitting.current = false; setError(cause instanceof Error ? cause.message : 'Please review your cart.'); }
  };
  return <div className="home-design craft-design"><PageLayout customHeader={<MobileHeader />} noPadding><div className="craft-review-body">
    <button className="craft-text-link" onClick={() => navigate('/personalized-coin')}><ArrowLeft size={16} /> Create another keepsake</button><p className="craft-eyebrow">MADE WITH MEANING</p><h1>Your Cart <small>(<AnimatedCount value={cartItems.length} />)</small></h1>
    <div className="craft-cart-feedback" role="status" aria-live="polite"><AnimatePresence initial={false}>{confirmation && <m.p key={confirmation} initial={reduced ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : config.micro }}>{confirmation}</m.p>}</AnimatePresence></div>
    {!cartItems.length ? <div className="craft-empty-cart"><ShoppingBag size={38} /><h2>Your story starts with a coin.</h2><p>Create a keepsake for someone who matters.</p><button className="craft-gold-button" onClick={() => navigate('/personalized-coin')}>Create Your Coin <ArrowRight size={18} /></button></div> : <>
      <div className="craft-cart-items">{cartItems.map(item => <article key={item.id} className="craft-cart-item"><div className="craft-cart-item-heading"><h2>Personalized Gold Coin</h2><button aria-label={`Remove ${item.front.message} from cart`} onClick={() => removeCoinFromCart(item.id)}><Trash2 size={17} /></button></div><div className="craft-cart-item-content"><CoinPreview face={item.front} side="front" occasion={item.occasion} compact /><div><CoinConfigurationDetails config={item} /><strong data-motion-value>{formatCurrency(calculateCoinPrice(item.weight, item.purity))}</strong><button className="craft-text-link" onClick={() => edit(item)}><PencilLine size={14} /> Edit this coin</button></div></div>{item.price !== calculateCoinPrice(item.weight, item.purity) && <p className="craft-price-note">Updated from saved estimate {formatCurrency(item.price)} using the current reference quote.</p>}</article>)}</div>
      <div className="craft-review-price"><p>Estimated total</p><strong data-motion-value>{formatCurrency(total)}</strong><small>Metal-value estimate; final making charges, taxes and delivery excluded.</small></div>
      {(error || invalid) && <p className="craft-error" role="alert">{error || invalid} Edit the affected coin to continue.</p>}
      <button className="craft-gold-button craft-full-button" disabled={Boolean(invalid)} onClick={() => confirm.current?.showModal()}>Review Demo Checkout <ArrowRight size={18} /></button>
    </>}
    <CraftDialog dialogRef={confirm} title="Review your keepsakes"><p>{cartItems.length} personalized {cartItems.length === 1 ? 'coin' : 'coins'} · {formatCurrency(total)}</p><p className="craft-checkout-note">Next, choose a demo payment method. No real money is charged. Your order and full coin configuration are saved after demo payment succeeds; physical coins do not increase your digital gold wallet.</p>{error && <p role="alert" className="craft-error">{error}</p>}<button className="craft-gold-button craft-full-button" onClick={placeOrder}>Confirm Demo Order <ArrowRight size={18} /></button></CraftDialog>
  </div></PageLayout></div>;
}
