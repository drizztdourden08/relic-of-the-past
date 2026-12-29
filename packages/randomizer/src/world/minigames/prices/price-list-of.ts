/* @layer shared-game @kind logic */
import type { Rng } from '../../../rng';
import { drawTicked } from '../../setting-pattern';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { PriceKind, PriceList, PriceSetting } from '../minigame.type';
import { priceAt } from './price-at';
import { PRICED_ROUNDS, REPEATED_ROUNDS } from './price-list.constants';

const usableKinds = ({ kinds, bottles }: PriceSetting): readonly PriceKind[] => kinds.filter((kind) => kind !== 'bottle' || bottles.length > 0);

const risingPrices = (setting: PriceSetting, draw: (share: number) => ShopPrice): PriceList => {
  const rounds = Math.min(Math.max(setting.rounds, 1), PRICED_ROUNDS);
  const prices = Array.from({ length: rounds }, (_unused, round) => draw(rounds === 1 ? 1 : round / (rounds - 1)));
  return { prices, tail: 1 };
};

/** The price of every round, or undefined for the game's own fee. `item` is the name of the one an item price asks to see. */
const priceListOf = (rng: Rng, setting: PriceSetting, item: string): PriceList | undefined => {
  if (setting.way === 'original') return undefined;
  const kinds = usableKinds(setting);
  const draw = (share: number): ShopPrice => {
    const kind = drawTicked(rng, kinds);
    return kind === undefined ? { currency: 'rupees', amount: 0 } : priceAt(rng, kind, share, setting, item);
  };
  if (setting.way === 'by-seed') return { prices: [draw(rng.next())], tail: 1 };
  if (setting.way === 'rising') return risingPrices(setting, draw);
  return { prices: Array.from({ length: PRICED_ROUNDS }, () => draw(rng.next())), tail: REPEATED_ROUNDS };
};

export { priceListOf };
