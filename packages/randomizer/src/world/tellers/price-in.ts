/* @layer shared-game @kind logic */
import { drawTicked } from '../setting-pattern';
import {
  MOST_ARROWS, MOST_BOMBS, PAID_BOTTLES, PRICE_RANGE, RISE_STEPS, RUPEES_PER_ARROW, RUPEES_PER_BOMB,
} from './teller-prices.constants';
import type { Rng } from '../../rng';
import type { SettingRange } from '../setting-pattern/setting-field.type';
import type { TellerPay, TellerPrice } from './teller.type';

const inGoods = (rupees: number, worth: number, most: number): number => Math.min(most, Math.max(1, Math.round(rupees / worth)));

const priceIn = (rng: Rng, pay: TellerPay, [first, last]: SettingRange): TellerPrice => {
  if (pay === 'bottle') return { pay, first: 1, step: 0, last: 1, bottle: drawTicked(rng, PAID_BOTTLES) };
  if (pay === 'rupees') return { pay, first, step: Math.ceil((last - first) / RISE_STEPS / PRICE_RANGE.step) * PRICE_RANGE.step, last };
  const [worth, most] = pay === 'bombs' ? [RUPEES_PER_BOMB, MOST_BOMBS] : [RUPEES_PER_ARROW, MOST_ARROWS];
  const [from, to] = [inGoods(first, worth, most), inGoods(last, worth, most)];
  return { pay, first: from, step: Math.ceil((to - from) / RISE_STEPS), last: to };
};

export { priceIn };
