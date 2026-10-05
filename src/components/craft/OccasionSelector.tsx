import { ArrowRight, Check } from 'lucide-react';
import { useRef } from 'react';
import { CRAFT_OCCASIONS } from '../../data/occasionData';
import type { OccasionId } from '../../data/coinData';
import { CraftDialog } from './CraftDialog';
export function OccasionSelector({ selected, onSelect }: { selected: OccasionId; onSelect: (id: OccasionId) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <section className="craft-section" aria-labelledby="occasion-heading">
    <div className="craft-heading-row"><div><h2 id="occasion-heading">Choose an Occasion</h2><p>Make every moment memorable.</p></div><button onClick={() => dialog.current?.showModal()}>See all <ArrowRight size={16} /></button></div>
    <div className="craft-occasion-scroll" role="tablist" aria-label="Coin occasion" onKeyDown={event => {
      const index = CRAFT_OCCASIONS.findIndex(item => item.id === selected);
      const next = event.key === 'ArrowRight' ? (index + 1) % CRAFT_OCCASIONS.length : event.key === 'ArrowLeft' ? (index + CRAFT_OCCASIONS.length - 1) % CRAFT_OCCASIONS.length : event.key === 'Home' ? 0 : event.key === 'End' ? CRAFT_OCCASIONS.length - 1 : -1;
      if (next >= 0) { event.preventDefault(); const id = CRAFT_OCCASIONS[next].id; onSelect(id); document.getElementById(`occasion-${id}`)?.focus({ preventScroll: true }); }
    }}>
      {CRAFT_OCCASIONS.map(item => <button key={item.id} role="tab" id={`occasion-${item.id}`} aria-label={item.label} tabIndex={selected === item.id ? 0 : -1} aria-selected={selected === item.id} aria-controls="occasion-designer" className="craft-occasion-card motion-card" onClick={() => onSelect(item.id)}>
        <span className="craft-occasion-photo" style={{ backgroundPosition: `${item.position} center` }} role="img" aria-label={`${item.label} celebration`} />
        <span className="craft-occasion-label">{item.label}<i>{selected === item.id ? <Check size={13} /> : <ArrowRight size={13} />}</i></span>
      </button>)}
    </div>
    <CraftDialog dialogRef={dialog} title="A coin for every occasion"><div className="craft-occasion-list">{CRAFT_OCCASIONS.map(item => <button key={item.id} onClick={() => { onSelect(item.id); dialog.current?.close(); }}><strong>{item.label}</strong><span>{item.description}</span></button>)}</div></CraftDialog>
  </section>;
}
