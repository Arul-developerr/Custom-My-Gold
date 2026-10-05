import { COIN_PURITIES, COIN_WEIGHTS, calculateCoinPrice, getCoinRate, type CoinCartItem, type CoinDraft, type CoinFace, type OccasionId } from '../data/coinData';
import { COIN_DESIGNS, COIN_FONTS, COIN_SYMBOLS } from '../data/coinDesignData';
import { CRAFT_OCCASIONS, createCoinDraft, defaultOccasionCustomization } from '../data/occasionData';

const object = (raw: unknown): Record<string, unknown> => raw && typeof raw === 'object' ? raw as Record<string, unknown> : {};
function restoreFace(raw: unknown, fallback: CoinFace): CoinFace {
  const face = object(raw);
  const symbol = COIN_SYMBOLS.find(item => item.id === face.symbol);
  return { design: COIN_DESIGNS.find(item => item.id === face.design)?.id ?? fallback.design,
    message: typeof face.message === 'string' ? face.message : fallback.message,
    font: COIN_FONTS.find(item => item.id === face.font)?.id ?? fallback.font,
    symbol: symbol ? symbol.id : fallback.symbol };
}
export function restoreCoinDraft(raw: unknown): CoinDraft {
  const stored = object(raw), draft = createCoinDraft(), customs = object(stored.customizations);
  for (const occasion of CRAFT_OCCASIONS) {
    const faces = object(customs[occasion.id]);
    draft.customizations[occasion.id] = { front: restoreFace(faces.front, draft.customizations[occasion.id].front), back: restoreFace(faces.back, draft.customizations[occasion.id].back) };
  }
  draft.occasion = CRAFT_OCCASIONS.find(item => item.id === stored.occasion)?.id ?? draft.occasion;
  draft.weight = COIN_WEIGHTS.find(weight => weight === stored.weight) ?? draft.weight;
  draft.purity = COIN_PURITIES.find(p => p.id === stored.purity)?.id ?? draft.purity;
  draft.side = stored.side === 'back' ? 'back' : 'front';
  draft.gift = stored.gift === true;
  draft.editingCartId = typeof stored.editingCartId === 'string' ? stored.editingCartId : null;
  return draft;
}
/** Upgrade existing cartItems storage into the existing AppContext, retaining both metadata and price. */
export function restoreCoinCart(raw: unknown): CoinCartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((candidate, index) => {
    const item = object(candidate);
    if (item.type !== 'personalized-coin' || typeof item.weight !== 'number' || !Number.isFinite(item.weight) || item.weight <= 0) return [];
    const aliases: Record<string, OccasionId> = { festival: 'festive', congratulations: 'corporate', 'thank-you': 'corporate', 'new-baby': 'birthday' };
    const id = CRAFT_OCCASIONS.find(o => o.id === item.occasion)?.id ?? aliases[String(item.occasion)] ?? 'birthday';
    const defaults = defaultOccasionCustomization(id);
    const front = restoreFace(item.front, defaults.front);
    if (!item.front && typeof item.message === 'string') front.message = item.message;
    const back = restoreFace(item.back, { ...defaults.back, design: COIN_DESIGNS.find(d => d.id === item.backDesign)?.id ?? defaults.back.design });
    const purity = COIN_PURITIES.find(p => p.id === item.purity)?.id ?? '24K';
    return [{ type: 'personalized-coin' as const, id: typeof item.id === 'string' ? item.id : `legacy-coin-${index}`, occasion: id, front, back, weight: item.weight, purity, gift: item.gift === true,
      price: typeof item.price === 'number' && Number.isFinite(item.price) ? item.price : calculateCoinPrice(item.weight, purity),
      pricePerGram: typeof item.pricePerGram === 'number' ? item.pricePerGram : getCoinRate(purity) }];
  });
}
