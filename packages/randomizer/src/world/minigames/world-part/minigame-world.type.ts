/* @layer shared-game @kind types */
import type { LocationKey } from '../../location-key';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { MinigameId } from '../minigame.type';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import type { PRICE_SLOTS } from './price-slots.constants';

type PriceSlot = (typeof PRICE_SLOTS)[number];

type DearestPrices = Readonly<Partial<Record<PriceSlot, ShopPrice>>>;

/** What the logic knows of the minigames: the places for items, and the dearest price of each kind. */
interface MinigameWorld {
  present: readonly LocationKey[];
  prices: Readonly<Record<MinigameId, DearestPrices>>;
  opens: NonNullable<MinigameSettings['opens']>;
}

export type { DearestPrices, MinigameWorld, PriceSlot };
