import { HOME_METAL_QUOTES } from './homeData';
export type OccasionId = 'birthday' | 'anniversary' | 'festive' | 'wedding' | 'corporate';
export type CoinSide = 'front' | 'back';
export type CoinPurity = '24K' | '22K' | '18K' | '14K';
export type CoinDesignId = 'tree-of-life' | 'lotus' | 'floral' | 'celebration' | 'elegant-border' | 'infinity' | 'rings' | 'initials' | 'traditional' | 'laurel';
export type CoinSymbol = 'heart' | 'star' | 'infinity' | 'crown' | 'floral' | 'rings' | null;
export type CoinFont = 'classic' | 'script' | 'modern' | 'traditional';
export interface CoinFace { design: CoinDesignId; message: string; font: CoinFont; symbol: CoinSymbol; }
export interface OccasionCustomization { front: CoinFace; back: CoinFace; }
export interface CoinDraft { occasion: OccasionId; customizations: Record<OccasionId, OccasionCustomization>; side: CoinSide; weight: number; purity: CoinPurity; gift: boolean; editingCartId: string | null; }
export interface PersonalizedCoinConfig { type: 'personalized-coin'; occasion: OccasionId; front: CoinFace; back: CoinFace; weight: number; purity: CoinPurity; gift: boolean; }
export interface CoinCartItem extends PersonalizedCoinConfig { id: string; price: number; pricePerGram: number; }
export const MAX_MESSAGE_LENGTH = 30;
export const COIN_WEIGHTS = [1, 2, 5, 10, 20, 50] as const;
export const COIN_PURITIES = [
  { id: '24K', fineness: '999.9', description: 'Purest' }, { id: '22K', fineness: '916', description: 'Popular' },
  { id: '18K', fineness: '750', description: 'Durable' }, { id: '14K', fineness: '585', description: 'Everyday' },
] as const;
/** Reuses Home/Invest quotes. 14K has no supplied quote and is explicitly an estimate. */
export function getCoinRate(purity: CoinPurity): number {
  if (purity === '14K') return getCoinRate('24K') * 14 / 24;
  const quote = HOME_METAL_QUOTES.find(item => item.id === purity.toLowerCase());
  if (!quote) throw new Error(`Missing shared ${purity} quote`);
  return Number(quote.price.replace(/[^\d.]/g, ''));
}
export function calculateCoinPrice(weight: number, purity: CoinPurity = '24K') { return Math.round(getCoinRate(purity) * weight); }
export function draftConfiguration(draft: CoinDraft): PersonalizedCoinConfig {
  const faces = draft.customizations[draft.occasion];
  return { type: 'personalized-coin', occasion: draft.occasion, front: { ...faces.front }, back: { ...faces.back }, weight: draft.weight, purity: draft.purity, gift: draft.gift };
}
export function coinValidation(config: PersonalizedCoinConfig): string | null {
  if (!COIN_WEIGHTS.some(weight => weight === config.weight) || !COIN_PURITIES.some(p => p.id === config.purity)) return 'Choose a valid weight and purity.';
  if (!config.front.message.trim()) return 'Add a message on the front of your coin before previewing.';
  if (Array.from(config.front.message).length > MAX_MESSAGE_LENGTH || Array.from(config.back.message).length > MAX_MESSAGE_LENGTH) return 'Keep each engraving within 30 characters.';
  return null;
}
