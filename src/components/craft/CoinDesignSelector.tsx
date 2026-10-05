import { useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COIN_DESIGNS } from '../../data/coinDesignData';
import type { CoinDesignId } from '../../data/coinData';
import { CoinArtwork } from './CoinArtwork';
import { CraftDialog } from './CraftDialog';
export function CoinDesignSelector({ selected, recommended, onSelect }: { selected: CoinDesignId; recommended: CoinDesignId[]; onSelect: (value: CoinDesignId) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <div className="craft-control"><div className="craft-control-heading"><h3>Choose a Design</h3><button onClick={() => dialog.current?.showModal()}>See all <ArrowRight size={14} /></button></div>
    <div className="craft-choice-grid" role="group" aria-label="Recommended coin designs">{recommended.map(id => <button key={id} aria-label={COIN_DESIGNS.find(item => item.id === id)?.label} title={COIN_DESIGNS.find(item => item.id === id)?.label} aria-pressed={id === selected} onClick={() => onSelect(id)}><CoinArtwork name={id} />{id === selected && <Check className="craft-choice-check" size={10} />}</button>)}</div>
    <CraftDialog dialogRef={dialog} title="Choose your engraving design"><div className="craft-design-list">{COIN_DESIGNS.map(item => <button key={item.id} aria-pressed={item.id === selected} onClick={() => { onSelect(item.id); dialog.current?.close(); }}><CoinArtwork name={item.id} /><span>{item.label}</span></button>)}</div></CraftDialog>
  </div>;
}
