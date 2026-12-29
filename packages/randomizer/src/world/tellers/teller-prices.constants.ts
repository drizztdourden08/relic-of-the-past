/* @layer shared-game @kind constants */
import type { ShopBottleContent } from '../shops/shop-price.type';

const PRICE_RANGE = { min: 0, max: 500, step: 10 } as const;

const STOCK_RANGE = { min: 0, max: 20 } as const;

const READING_PRICES: readonly number[] = [10, 15, 20, 30];

const RUPEES_PER_BOMB = 15;
const RUPEES_PER_ARROW = 6;
const MOST_BOMBS = 10;
const MOST_ARROWS = 30;
const RISE_STEPS = 4;

const PAID_BOTTLES: readonly ShopBottleContent[] = ['red-potion', 'green-potion', 'blue-potion', 'fairy', 'bee'];

export { MOST_ARROWS, MOST_BOMBS, PAID_BOTTLES, PRICE_RANGE, READING_PRICES, RISE_STEPS, RUPEES_PER_ARROW, RUPEES_PER_BOMB, STOCK_RANGE };
