import { MAX_MESSAGE_LENGTH } from '../../data/coinData';
export function CoinTextEditor({ value, onChange, side, suggestion, onUseSuggestion }: { value: string; onChange: (value: string) => void; side: string; suggestion: string; onUseSuggestion: () => void }) {
  const count = Array.from(value).length;
  return <div className="craft-control"><div className="craft-control-heading"><label htmlFor="coin-message">Your Text <span className="sr-only">({side} engraving)</span></label><span id="coin-message-counter">{count}/{MAX_MESSAGE_LENGTH}</span></div>
    <input id="coin-message" value={value} onChange={event => onChange(event.target.value)} placeholder="Your Message" aria-describedby="coin-message-counter coin-message-hint" />
    <p id="coin-message-hint" className="craft-input-hint">{side === 'front' ? 'A few words. A lifetime of meaning.' : 'Leave blank for artwork only.'}</p>
    <button className="craft-suggestion" onClick={onUseSuggestion}>Use suggested message: <span>{suggestion}</span></button>
  </div>;
}
