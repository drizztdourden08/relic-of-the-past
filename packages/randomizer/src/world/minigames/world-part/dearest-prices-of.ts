/* @layer shared-game @kind logic */
import type { ShopPrice } from '../../shops/shop-price.type';
import type { DearestPrices, PriceSlot } from './minigame-world.type';

const slotOf = (price: ShopPrice): PriceSlot => (price.currency === 'bottle' ? `bottle-${price.content}` : price.currency);

const isDearer = (price: ShopPrice, held: ShopPrice | undefined): boolean =>
  held === undefined || ('amount' in price && 'amount' in held && (price.amount ?? 0) > (held.amount ?? 0));

const dearestPricesOf = (prices: readonly ShopPrice[]): DearestPrices => {
  const dearest: Partial<Record<PriceSlot, ShopPrice>> = {};
  for (const price of prices) {
    const slot = slotOf(price);
    if (isDearer(price, dearest[slot])) dearest[slot] = price;
  }
  return dearest;
};

export { dearestPricesOf };
