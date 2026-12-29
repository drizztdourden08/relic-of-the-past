/* @layer shared-game @kind logic */
import { itemAt } from '../../../checked-access';
import type { Rng } from '../../../rng';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { NumberRange, PriceSetting } from '../minigame.type';
import type { PriceDraw } from './price-draw.type';
import { RUPEE_STEP } from './price-at.constants';

const amountAt = ([from, to]: NumberRange, share: number, step = 1): number =>
  Math.min(to, from + Math.round(((to - from) * share) / step) * step);

const priceAt = (rng: Rng, { kind, share, item }: PriceDraw, setting: PriceSetting): ShopPrice => {
  if (kind === 'item') return { currency: 'item', itemName: item };
  if (kind === 'bottle') return { currency: 'bottle', content: itemAt(setting.bottles, rng.int(setting.bottles.length)) };
  return { currency: kind, amount: amountAt(setting[kind], share, kind === 'rupees' ? RUPEE_STEP : 1) };
};

export { priceAt };
