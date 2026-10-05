import type { CoinSide } from '../../data/coinData';
export function CoinSideSelector({ value, onChange }: { value: CoinSide; onChange: (side: CoinSide) => void }) {
  return <div data-motion-segmented className="craft-side-selector" role="group" aria-label="Coin preview side">{(['front', 'back'] as const).map(side => <button key={side} aria-pressed={value === side} onClick={() => onChange(side)}>{side === 'front' ? 'Front' : 'Back'}</button>)}</div>;
}
