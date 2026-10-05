import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COIN_SYMBOLS } from '../../data/coinDesignData';
import type { CoinSymbol } from '../../data/coinData';
import { CoinArtwork } from './CoinArtwork';
import { CraftDialog } from './CraftDialog';
export function CoinSymbolSelector({ value, recommended, onChange }: { value: CoinSymbol; recommended: CoinSymbol[]; onChange: (symbol: CoinSymbol) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const choices = [...new Set([null, ...recommended, value])];
  return <div className="craft-control"><div className="craft-control-heading"><h3>Choose a Symbol <small>(Optional)</small></h3><button onClick={() => dialog.current?.showModal()}>See all <ArrowRight size={14} /></button></div>
    <div className="craft-choice-grid" role="group" aria-label="Engraved symbol">{choices.map(symbol => <button key={symbol ?? 'none'} aria-label={COIN_SYMBOLS.find(item => item.id === symbol)?.label} title={COIN_SYMBOLS.find(item => item.id === symbol)?.label} aria-pressed={symbol === value} onClick={() => onChange(symbol)}><CoinArtwork name={symbol} />{symbol === value && <Check className="craft-choice-check" size={10} />}</button>)}</div>
    <CraftDialog dialogRef={dialog} title="Choose your engraved symbol"><div className="craft-design-list">{COIN_SYMBOLS.map(symbol => <button key={symbol.id ?? 'none'} aria-pressed={symbol.id === value} onClick={() => { onChange(symbol.id); dialog.current?.close(); }}><CoinArtwork name={symbol.id} /><span>{symbol.label}</span></button>)}</div></CraftDialog>
  </div>;
}
