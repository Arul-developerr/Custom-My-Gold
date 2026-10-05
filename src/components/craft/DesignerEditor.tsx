import { useState } from 'react';
import { Flower2, Heart, PencilLine, Trees, Type } from 'lucide-react';
import type { useCoinCustomization } from '../../hooks/useCoinCustomization';
import type { CraftOccasion } from '../../data/occasionData';
import { CoinPreview } from './CoinPreview';
import { CoinSideSelector } from './CoinSideSelector';
import { CoinDesignSelector } from './CoinDesignSelector';
import { CoinTextEditor } from './CoinTextEditor';
import { CoinSymbolSelector } from './CoinSymbolSelector';
import { CoinFontSelector } from './CoinFontSelector';
export interface DesignerProps { engine: ReturnType<typeof useCoinCustomization>; }
export function DesignerEditor({ engine, occasion }: DesignerProps & { occasion: CraftOccasion }) {
  const { draft, face, updateFace } = engine;
  const [activeTool, setActiveTool] = useState(draft.side === 'front' ? 'front' : 'back');
  const tools = [{ id: 'front', label: 'Front Design', icon: Trees }, { id: 'back', label: 'Back Design', icon: Flower2 }, { id: 'text', label: 'Text Engraving', icon: PencilLine }, { id: 'font', label: 'Font Style', icon: Type }, { id: 'symbol', label: 'Add Symbol', icon: Heart }];
  const chooseTool = (id: string) => {
    setActiveTool(id);
    if (id === 'front' || id === 'back') engine.selectSide(id);
    else if (id === 'text') document.getElementById('coin-message')?.focus({ preventScroll: true });
    else if (id === 'font') document.getElementById('coin-font')?.focus({ preventScroll: true });
    else if (id === 'symbol') document.querySelector<HTMLButtonElement>('[aria-label="Engraved symbol"] button')?.focus({ preventScroll: true });
  };
  return <div className={`craft-occasion-designer craft-designer-${occasion.id}`} data-occasion={occasion.id}>
    <div className="craft-emotional-context"><h3>{occasion.title}</h3><p>{occasion.description}</p></div>
    <div className="craft-editor-grid">
      <div className="craft-tool-rail" role="group" aria-label="Customization tools">{tools.map(({ id, label, icon: Icon }) => <button key={id} aria-pressed={activeTool === id} onClick={() => chooseTool(id)}><Icon size={19} /><span>{label}</span></button>)}</div>
      <div className="craft-editor-preview"><CoinPreview face={face} side={draft.side} occasion={occasion.id} /><CoinSideSelector value={draft.side} onChange={side => { engine.selectSide(side); setActiveTool(side); }} /></div>
      <div className="craft-editor-controls" data-active-tool={activeTool}>
        <CoinDesignSelector selected={face.design} recommended={occasion.designs} onSelect={design => updateFace({ design })} />
        <CoinTextEditor value={face.message} onChange={engine.setMessage} side={draft.side} suggestion={occasion.message} onUseSuggestion={() => engine.setMessage(occasion.message)} />
        <CoinFontSelector value={face.font} onChange={font => updateFace({ font })} />
        <CoinSymbolSelector value={face.symbol} recommended={occasion.symbols} onChange={symbol => updateFace({ symbol })} />
      </div>
    </div>
  </div>;
}
