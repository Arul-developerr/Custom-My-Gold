import { useRef } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { COIN_PURITIES, COIN_WEIGHTS, type CoinPurity } from '../../data/coinData';
import { CraftDialog } from './CraftDialog';
export function WeightPuritySelector({ weight, purity, onWeight, onPurity }: { weight: number; purity: CoinPurity; onWeight: (weight: number) => void; onPurity: (purity: CoinPurity) => void }) {
  const guide = useRef<HTMLDialogElement>(null);
  return <section className="craft-section" aria-labelledby="purity-heading"><div className="craft-heading-row"><div><h2 id="purity-heading">Select Weight &amp; Purity</h2><p>Choose the purity and weight that suits your needs.</p></div><button className="craft-guide-link" onClick={() => guide.current?.showModal()}><Info size={16} /> Gold Purity Guide <ArrowRight size={14} /></button></div>
    <div className="craft-purity-grid" role="group" aria-label="Coin purity">{COIN_PURITIES.map(item => <button key={item.id} aria-pressed={purity === item.id} onClick={() => onPurity(item.id)}><span className="craft-mini-coin" aria-hidden="true">Au</span><span><strong>{item.id}</strong><small>{item.fineness} ({item.description})</small></span></button>)}</div>
    <div className="craft-weight-grid" role="group" aria-label="Coin weight">{COIN_WEIGHTS.map(value => <button key={value} aria-pressed={weight === value} onClick={() => onWeight(value)}>{value} g</button>)}</div>
    {purity === '14K' && <p className="craft-price-note">14K is an indicative estimate derived from the shared 24K rate (14/24), not a quoted 14K market price.</p>}
    <CraftDialog dialogRef={guide} title="Gold Purity Guide"><div className="craft-purity-guide">{COIN_PURITIES.map(item => <div key={item.id}><strong>{item.id} · {item.fineness}</strong><p>{item.description} — {item.id === '24K' ? 'Nearly pure gold, prized for its rich color.' : item.id === '22K' ? 'About 91.6% gold, a traditional jewelry choice.' : item.id === '18K' ? '75% gold, blended for added strength.' : 'About 58.5% gold, a versatile everyday blend.'}</p></div>)}<p>Rates are the same reference quotes used on Home and Invest. 14K is derived from 24K. Final making charges, taxes and delivery are not available in this demo estimate.</p></div></CraftDialog>
  </section>;
}
