import { memo } from 'react';
import { LoadingCoinArtwork } from '../loading/LoadingCoinArtwork';
import blankCoinImage from '../../assets/imagery/blank-coin.jpg';
import { AnimatePresence, m } from 'framer-motion';
import { useMotionSettings } from '../motion/useMotionSettings';
import { Flower2, Heart, Infinity as InfinityIcon, Leaf, Sprout, Star, Trees, Crown, Circle, Cake } from 'lucide-react';
import { COIN_FONTS } from '../../data/coinDesignData';
import { getOccasion } from '../../data/occasionData';
import type { CoinFace, CoinSide, OccasionId } from '../../data/coinData';

function engravingLines(message: string) {
  const words = (message.trim() || 'Your Message').split(/\s+/);
  const lines: string[] = [];
  for (const word of words) {
    const chunks = Array.from(word);
    while (chunks.length > 12) lines.push(chunks.splice(0, 12).join(''));
    const rest = chunks.join(''), last = lines.length - 1;
    if (last >= 0 && Array.from(`${lines[last]} ${rest}`).length <= 12) lines[last] += ` ${rest}`;
    else if (rest) lines.push(rest);
  }
  return lines;
}
const Motif = ({ design, message }: { design: CoinFace['design']; message: string }) => {
  const props = { x: 94, y: 47, width: 52, height: 52, strokeWidth: 1.4 };
  switch (design) {
    case 'tree-of-life': return <Trees {...props} />;
    case 'floral': return <Flower2 {...props} />;
    case 'lotus': return <Sprout {...props} />;
    case 'traditional': return <g><Sprout {...props} /><circle cx="120" cy="74" r="31" fill="none" strokeDasharray="2 3" /></g>;
    case 'infinity': return <InfinityIcon {...props} />;
    case 'rings': return <g><Circle x={86} y={51} width={44} height={44} /><Circle x={110} y={51} width={44} height={44} /></g>;
    case 'celebration': return <Cake {...props} />;
    case 'laurel': return <Leaf {...props} />;
    case 'initials': return <text x="120" y="88" textAnchor="middle" fontFamily="Georgia,serif" fontSize="30">{message.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(word => Array.from(word)[0]).join('').toLocaleUpperCase() || 'A'}</text>;
    case 'elegant-border': return <g>{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30} 120 120)`} d="M120 26 Q130 33 120 42 Q110 33 120 26" fill="none" strokeWidth="1" />)}</g>;
  }
};
const Symbol = ({ symbol }: { symbol: CoinFace['symbol'] }) => {
  const props = { x: 109, y: 176, width: 22, height: 22, strokeWidth: 1.4 };
  switch (symbol) {
    case 'heart': return <Heart {...props} fill="currentColor" />;
    case 'star': return <Star {...props} />;
    case 'infinity': return <InfinityIcon {...props} />;
    case 'crown': return <Crown {...props} />;
    case 'floral': return <Flower2 {...props} />;
    case 'rings': return <g><Circle x={101} y={176} width={22} height={22} /><Circle x={117} y={176} width={22} height={22} /></g>;
    default: return null;
  }
};
export const CoinPreview = memo(function CoinPreview({ face, side, occasion, compact = false, readOnly = false }: { face: CoinFace; side: CoinSide; occasion: OccasionId; compact?: boolean; readOnly?: boolean }) {
  const { config, reduced } = useMotionSettings();
  const font = COIN_FONTS.find(item => item.id === face.font)!;
  const lines = readOnly && !face.message.trim() ? [] : engravingLines(face.message);
  const data = getOccasion(occasion);
  return <figure className={`craft-preview ${compact ? 'craft-preview-compact' : ''}`} style={{ '--occasion-accent': data.accent } as React.CSSProperties}>
    <div className="craft-preview-scene" data-motion-managed>
      <div className="craft-scene-image" style={{ backgroundPosition: `${data.position} center` }} aria-hidden="true" />
      <svg className="craft-coin-svg" viewBox="0 0 240 240" role="img" aria-label={`${side} coin: ${face.message.trim() || (readOnly ? 'Artwork only' : 'Your Message')}. ${face.design}. ${face.symbol ?? 'No symbol'}. ${font.label}`}>
        <LoadingCoinArtwork src={blankCoinImage} />
        <AnimatePresence initial={false}><m.g key={`${occasion}|${side}|${face.design}|${face.font}|${face.symbol}`} className="craft-engraving" color="#755013" stroke="currentColor" fill="currentColor" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : config.component, ease: config.ease }}>
          <Motif design={face.design} message={face.message} />
          {face.design === 'floral' && <circle cx="120" cy="120" r="92" fill="none" strokeDasharray="2 5" strokeWidth="1.5" />}
          {lines.map((line, i) => <text key={i} x="120" y={lines.length === 1 ? 137 : 116 + i * 19} textAnchor="middle" fontFamily={font.family} fontStyle={font.italic ? 'italic' : 'normal'} fontSize="16" stroke="none">{line}</text>)}
          <Symbol symbol={face.symbol} />
        </m.g></AnimatePresence>
      </svg>
    </div>
    <figcaption>{side === 'front' ? 'Front' : 'Back'} engraving <span>•</span> {readOnly ? 'Saved design' : 'Live preview'}</figcaption>
  </figure>;
});
