import { COIN_FONTS } from '../../data/coinDesignData';
import type { CoinFont } from '../../data/coinData';
export function CoinFontSelector({ value, onChange }: { value: CoinFont; onChange: (font: CoinFont) => void }) {
  return <div className="craft-control"><label htmlFor="coin-font">Font Style</label><select id="coin-font" value={value} onChange={event => onChange(event.target.value as CoinFont)}>{COIN_FONTS.map(font => <option key={font.id} value={font.id}>{font.label}</option>)}</select></div>;
}
