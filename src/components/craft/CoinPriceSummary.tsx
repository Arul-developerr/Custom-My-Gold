import { ArrowRight } from 'lucide-react';
import { calculateCoinPrice, type CoinPurity } from '../../data/coinData';
import { formatCurrency } from '../../data/goldData';
export function CoinPriceSummary({ weight, purity, onPreview, editing }: { weight: number; purity: CoinPurity; onPreview: () => void; editing: boolean }) {
  return <section className="craft-price-summary" aria-label="Estimated coin price"><div><p>Estimated Price</p><strong data-motion-value>{formatCurrency(calculateCoinPrice(weight, purity))}</strong><small>({purity} Gold · {weight} g)</small></div><button className="craft-gold-button motion-gold" onClick={onPreview}>{editing ? 'Review Your Changes' : 'Next: Preview Coin'}<ArrowRight size={19} /></button><p className="craft-price-note">Metal-value estimate. Making charges, taxes and delivery are not included.</p></section>;
}
