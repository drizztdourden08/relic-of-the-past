/* @layer shared-game @kind logic */
import { drawTicked } from '../setting-pattern';
import { GOODS, PAID_BOTTLES, PRICE_RANGE, RISE_STEPS } from './teller-prices.constants';
import type { Rng } from '../../rng';
import type { TellerAsk, TellerPrice } from './teller.type';

const inGoods = (rupees: number, { worth, most }: { worth: number; most: number }): number =>
  Math.min(most, Math.max(1, Math.round(rupees / worth)));

const priceIn = (rng: Rng, { pay, range: [first, last], shows }: TellerAsk): TellerPrice => {
  if (pay === 'bottle') return { pay, first: 1, step: 0, last: 1, bottle: drawTicked(rng, PAID_BOTTLES) };
  if (pay === 'item') return { pay, first: 1, step: 0, last: 1, item: drawTicked(rng, shows) };
  if (pay === 'rupees') return { pay, first, step: Math.ceil((last - first) / RISE_STEPS / PRICE_RANGE.step) * PRICE_RANGE.step, last };
  const [from, to] = [inGoods(first, GOODS[pay]), inGoods(last, GOODS[pay])];
  return { pay, first: from, step: Math.ceil((to - from) / RISE_STEPS), last: to };
};

export { priceIn };
