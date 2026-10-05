import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { MobileHeader } from '../components/home/MobileHeader';
import { CoinPreview } from '../components/craft/CoinPreview';
import { CoinConfigurationDetails } from '../components/craft/CoinConfigurationDetails';
import { CraftTrustFeatures } from '../components/craft/CraftTrustFeatures';
import { useCoinCustomization } from '../hooks/useCoinCustomization';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { useApp } from '../context/AppContext';
import { calculateCoinPrice, coinValidation } from '../data/coinData';
import { formatCurrency } from '../data/goldData';
import '../components/home/home.css';
import '../components/craft/craft.css';
export function CraftPreview() {
  const { config, draft } = useCoinCustomization();
  const { addCoinToCart } = useApp();
  const navigate = useMotionNavigate();
  const adding = useRef(false);
  const [error, setError] = useState('');
  const invalid = coinValidation(config);
  const add = () => {
    if (adding.current) return;
    if (invalid) { setError(invalid); return; }
    adding.current = true;
    try { addCoinToCart(config, draft.editingCartId); navigate('/craft/cart', { state: { cartConfirmation: draft.editingCartId ? 'Coin updated in your cart.' : config.gift ? 'Gift added to your cart.' : 'Coin added to your cart.' } }); } catch (cause) { adding.current = false; setError(cause instanceof Error ? cause.message : 'Please review your coin.'); }
  };
  return <div className="home-design craft-design"><PageLayout customHeader={<MobileHeader />} noPadding><div className="craft-review-body">
    <button className="craft-text-link" onClick={() => navigate('/personalized-coin')}><ArrowLeft size={16} /> Back to your design</button>
    <p className="craft-eyebrow">YOUR STORY, CAST IN GOLD</p><h1>Your Personalized Coin</h1><p className="craft-review-subtitle">A final look at something made with meaning.</p>
    <div className="craft-review-coins"><CoinPreview face={config.front} side="front" occasion={config.occasion} compact /><CoinPreview face={config.back} side="back" occasion={config.occasion} compact /></div>
    <CoinConfigurationDetails config={config} />
    <div className="craft-review-price"><p>Estimated Price</p><strong data-motion-value>{formatCurrency(calculateCoinPrice(config.weight, config.purity))}</strong><small>Metal value only; final making charges, taxes and delivery excluded.{config.purity === '14K' && ' 14K is derived from the 24K reference quote.'}</small></div>
    {(error || invalid) && <p role="alert" className="craft-error">{error || invalid}</p>}
    <button className="craft-gold-button motion-gold craft-full-button" onClick={add} disabled={Boolean(invalid)}><ShoppingBag size={18} />{draft.editingCartId ? 'Update Coin in Cart' : 'Add Your Coin to Cart'}<ArrowRight size={18} /></button>
    <button className="craft-outline-button craft-full-button" onClick={() => navigate('/personalized-coin')}>Edit Customization</button>
    <CraftTrustFeatures />
  </div></PageLayout></div>;
}
