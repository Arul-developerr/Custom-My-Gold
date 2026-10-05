import { LoadingImage } from '../loading/LoadingImage';
import { memo } from 'react';
import { ArrowRight, Gift, Heart, PencilLine } from 'lucide-react';
export const CraftHero = memo(function CraftHero() {
  return <section className="craft-hero" aria-labelledby="craft-heading">
    <LoadingImage src="/home/home-hero-coin.jpg" alt="Personalized round gold coin in an emerald velvet keepsake box" fetchPriority="high" />
    <div className="craft-hero-copy"><p className="craft-eyebrow">CRAFT YOUR STORY</p>
      <h1 id="craft-heading">Personalized<br />Gold Coins</h1>
      <p>Turn your emotions into timeless<br />gold keepsakes.</p>
      <div className="craft-hero-benefits">{[{ icon: Heart, text: <>Celebrate<br />Loved Ones</> }, { icon: PencilLine, text: <>Custom<br />Engravings</> }, { icon: Gift, text: <>Perfect for<br />Every Occasion</> }].map(({ icon: Icon, text }, i) => <div key={i}><span><Icon size={18} /></span><small>{text}</small></div>)}</div>
      <a href="#coin-designer" className="craft-gold-button motion-gold">Create Your Coin <ArrowRight size={17} /></a>
    </div>
    <span className="craft-hero-seal" aria-hidden="true"><Gift size={20} />A GIFT<br />THAT LIVES<br />FOREVER<Heart size={12} fill="currentColor" /></span>
  </section>;
});
