import type { CoinDesignId, CoinFont, CoinSymbol } from './coinData';
export const COIN_DESIGNS: { id: CoinDesignId; label: string }[] = [
  { id: 'tree-of-life', label: 'Tree of Life' }, { id: 'lotus', label: 'Lotus' },
  { id: 'floral', label: 'Floral' }, { id: 'celebration', label: 'Celebration' },
  { id: 'elegant-border', label: 'Elegant border' }, { id: 'infinity', label: 'Infinity' },
  { id: 'rings', label: 'Intertwined rings' }, { id: 'initials', label: 'Elegant initials' },
  { id: 'traditional', label: 'Traditional' }, { id: 'laurel', label: 'Laurel' },
];
export const COIN_FONTS: { id: CoinFont; label: string; family: string; italic?: boolean }[] = [
  { id: 'classic', label: 'Classic Serif', family: 'Georgia, serif' },
  { id: 'script', label: 'Elegant Script', family: 'Allura, cursive' },
  { id: 'modern', label: 'Modern', family: 'Inter, sans-serif' },
  { id: 'traditional', label: 'Traditional', family: '"Playfair Display", Georgia, serif' },
];
export const COIN_SYMBOLS: { id: CoinSymbol; label: string }[] = [
  { id: null, label: 'No Symbol' }, { id: 'heart', label: 'Heart' }, { id: 'star', label: 'Star' },
  { id: 'infinity', label: 'Infinity' }, { id: 'crown', label: 'Crown' }, { id: 'floral', label: 'Floral' }, { id: 'rings', label: 'Rings' },
];
