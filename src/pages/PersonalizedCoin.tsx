import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Gift, ShoppingBag } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { MobileHeader } from '../components/home/MobileHeader';
import { LiveGoldPrice } from '../components/home/LiveGoldPrice';
import { CraftHero } from '../components/craft/CraftHero';
import { OccasionSelector } from '../components/craft/OccasionSelector';
import { DesignYourCoin } from '../components/craft/DesignYourCoin';
import { WeightPuritySelector } from '../components/craft/WeightPuritySelector';
import { CoinPriceSummary } from '../components/craft/CoinPriceSummary';
import { CraftTrustFeatures } from '../components/craft/CraftTrustFeatures';
import { useCoinCustomization } from '../hooks/useCoinCustomization';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { useApp } from '../context/AppContext';
import { coinValidation } from '../data/coinData';
import { AnimatedCount } from '../components/motion/AnimatedCount';
import '../components/home/home.css';
import '../components/craft/craft.css';

export function PersonalizedCoin() {
  const engine = useCoinCustomization();
  const { cartItems } = useApp();
  const navigate = useMotionNavigate();
  const location = useLocation();
  const [error, setError] = useState('');
  const arrivedAsGift = (location.state as { bottomTab?: string } | null)?.bottomTab === 'gift';
  const { setGift } = engine;
  useEffect(() => { if (arrivedAsGift) setGift(true); }, [arrivedAsGift]); // eslint-disable-line react-hooks/exhaustive-deps
  const preview = () => {
    const invalid = coinValidation(engine.config);
    if (invalid) { setError(invalid); return; }
    setError(''); navigate('/craft/preview');
  };
  return <div className="home-design craft-design"><PageLayout customHeader={<MobileHeader />} noPadding>
    <LiveGoldPrice /><CraftHero />
    <OccasionSelector selected={engine.draft.occasion} onSelect={engine.selectOccasion} />
    <div className="craft-utility"><label><input type="checkbox" checked={engine.draft.gift} onChange={event => engine.setGift(event.target.checked)} /><Gift size={16} /> Make this a gift</label><button onClick={() => navigate('/craft/cart')}><ShoppingBag size={16} /> Your Cart (<AnimatedCount value={cartItems.length} />)</button></div>
    <DesignYourCoin engine={engine} />
    <WeightPuritySelector weight={engine.draft.weight} purity={engine.draft.purity} onWeight={engine.setWeight} onPurity={engine.setPurity} />
    {error && coinValidation(engine.config) && <p className="craft-error" role="alert">{coinValidation(engine.config)}</p>}
    <CoinPriceSummary weight={engine.draft.weight} purity={engine.draft.purity} onPreview={preview} editing={Boolean(engine.draft.editingCartId)} />
    <CraftTrustFeatures />
  </PageLayout></div>;
}
