import type { CoinDraft, CoinDesignId, CoinSymbol, OccasionId, OccasionCustomization } from './coinData';
export interface CraftOccasion {
  id: OccasionId; label: string; title: string; description: string; message: string;
  designs: CoinDesignId[]; symbols: CoinSymbol[]; position: string; accent: string;
}
export const CRAFT_OCCASIONS: CraftOccasion[] = [
  { id: 'birthday', label: 'Birthday', title: 'A Birthday Worth Remembering', description: 'For the person who made your world brighter.', message: 'Happy Birthday Amma', designs: ['tree-of-life', 'floral', 'celebration', 'elegant-border'], symbols: ['heart', 'floral', 'star'], position: '0%', accent: '#c7a45a' },
  { id: 'anniversary', label: 'Anniversary', title: 'A Love That Lasts', description: 'For a love worth keeping forever.', message: 'Happy Anniversary, My Love', designs: ['infinity', 'rings', 'floral', 'initials'], symbols: ['infinity', 'rings', 'floral'], position: '25%', accent: '#b99b72' },
  { id: 'festive', label: 'Festive', title: 'Celebrate Together', description: 'For moments that bring everyone together.', message: 'Shubh Deepavali', designs: ['lotus', 'traditional', 'floral', 'celebration'], symbols: ['floral', 'star', 'heart'], position: '50%', accent: '#be923e' },
  { id: 'wedding', label: 'Wedding', title: 'A New Beginning, Cast in Gold', description: 'For a beautiful beginning.', message: 'A Lifetime of Happiness', designs: ['rings', 'traditional', 'floral', 'initials'], symbols: ['rings', 'heart', 'floral'], position: '75%', accent: '#c2ab88' },
  { id: 'corporate', label: 'Corporate', title: 'A Milestone Worth Remembering', description: 'For milestones worth remembering.', message: 'Congratulations on Achievement', designs: ['laurel', 'initials', 'elegant-border', 'tree-of-life'], symbols: ['star', 'crown', null], position: '100%', accent: '#a18a54' },
];
export function getOccasion(id: OccasionId) { return CRAFT_OCCASIONS.find(item => item.id === id)!; }
export function defaultOccasionCustomization(id: OccasionId): OccasionCustomization {
  const occasion = getOccasion(id);
  return { front: { design: occasion.designs[0], message: occasion.message, font: 'classic', symbol: occasion.symbols[0] }, back: { design: occasion.designs[1], message: '', font: 'traditional', symbol: null } };
}
export function createCoinDraft(): CoinDraft {
  return { occasion: 'birthday', customizations: Object.fromEntries(CRAFT_OCCASIONS.map(item => [item.id, defaultOccasionCustomization(item.id)])) as CoinDraft['customizations'], side: 'front', weight: 5, purity: '24K', gift: false, editingCartId: null };
}
