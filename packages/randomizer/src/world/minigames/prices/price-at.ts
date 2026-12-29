/* @layer shared-game @kind logic */
import { itemAt } from '../../../checked-access';
import type { Rng } from '../../../rng';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { NumberRange, PriceKind, PriceSetting } from '../minigame.type';

const RUPEE_STEP = 5;

const amountAt = ([from, to]: NumberRange, share: number, step = 1): number =>
  Math.min(to, from + Math.round(((to - from) * share) / step) * step);

/** One price of a kind. `share` says where between the two ends of its range it lies, from 0 to 1. */
const priceAt = (rng: Rng, kind: PriceKind, share: number, setting: PriceSetting, item: string): ShopPrice => {
  if (kind === 'item') return { currency: 'item', itemName: item };
  if (kind === 'bottle') return { currency: 'bottle', content: itemAt(setting.bottles, rng.int(setting.bottles.length)) };
  return { currency: kind, amount: amountAt(setting[kind], share, kind === 'rupees' ? RUPEE_STEP : 1) };
};

export { priceAt };
