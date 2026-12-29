/* @layer shared-game @kind constants */
import type { ShopBottleContent } from '../shops/shop-price.type';

const PRICE_RANGE = { min: 0, max: 500, step: 10 } as const;

const STOCK_RANGE = { min: 0, max: 20 } as const;

const READING_PRICES: readonly number[] = [10, 15, 20, 30];

const GOODS = {
  bombs: { worth: 15, most: 10 },
  arrows: { worth: 6, most: 30 },
  hearts: { worth: 80, most: 5 },
} as const;

const RISE_STEPS = 4;

const PAID_BOTTLES: readonly ShopBottleContent[] = ['red-potion', 'green-potion', 'blue-potion', 'fairy', 'bee'];

export { GOODS, PAID_BOTTLES, PRICE_RANGE, READING_PRICES, RISE_STEPS, STOCK_RANGE };
