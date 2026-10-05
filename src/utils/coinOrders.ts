import type { Order } from '../types';
import { calculateCoinPrice, coinValidation, getCoinRate, type CoinCartItem } from '../data/coinData';
import { generateOrderId } from '../data/goldData';
/** Same explicit demo-order behavior as the app, retaining physical-product metadata. */
export function createCoinOrders(items: CoinCartItem[]): Order[] {
  for (const item of items) { const invalid = coinValidation(item); if (invalid) throw new Error(invalid); }
  return items.map(item => ({
    id: generateOrderId(), type: 'Buy', purity: item.purity, grams: item.weight,
    amount: calculateCoinPrice(item.weight, item.purity), pricePerGram: getCoinRate(item.purity),
    status: 'Processing', date: new Date().toLocaleString('en-IN'), paymentMethod: 'Demo checkout — no payment collected',
    productType: 'personalized-coin', customization: { type: item.type, occasion: item.occasion, front: { ...item.front }, back: { ...item.back }, weight: item.weight, purity: item.purity, gift: item.gift },
  }));
}
