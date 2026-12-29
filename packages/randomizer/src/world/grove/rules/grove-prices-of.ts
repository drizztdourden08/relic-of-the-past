/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import { drawRange } from '../../setting-pattern';
import type { SettingRange } from '../../setting-pattern';
import type { GrovePriceWay } from '../grove.type';
import { PRICED_GAMES, RISING_GAMES, RUPEE_STEP } from './grove-prices.constants';

const rounded = (rupees: number, [from, to]: SettingRange): number =>
  Math.min(to, Math.max(from, Math.round(rupees / RUPEE_STEP) * RUPEE_STEP));

const grovePricesOf = (rng: Rng, way: GrovePriceWay, range: SettingRange): readonly number[] => {
  const [from, to] = range;
  const drawn = (): number => rounded(drawRange(rng, range), range);
  if (way === 'original') return [];
  if (way === 'free') return [0];
  if (way === 'by-seed') return [drawn()];
  if (way === 'every-try') return Array.from({ length: PRICED_GAMES }, drawn);
  return Array.from({ length: RISING_GAMES }, (_unused, game) => rounded(from + ((to - from) * game) / (RISING_GAMES - 1), range));
};

export { grovePricesOf };
