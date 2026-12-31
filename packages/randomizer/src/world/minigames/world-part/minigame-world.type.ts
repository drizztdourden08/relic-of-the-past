/* @layer shared-game @kind types */
import type { LocationKey } from '../../location-key';
import type { ShopPrice } from '../../shops/shop-price.type';
import type { MinigameId } from '../minigame.type';
import type { MinigameSettings } from '../settings/minigame-settings.type';
import type { PRICE_SLOTS } from './price-slots.constants';

type PriceSlot = (typeof PRICE_SLOTS)[number];

type DearestPrices = Readonly<Partial<Record<PriceSlot, ShopPrice>>>;

interface MinigameWorld {
  present: readonly LocationKey[];
  prices: Readonly<Record<MinigameId, DearestPrices>>;
  opens: NonNullable<MinigameSettings['opens']>;
  mazeFindWaits?: boolean;
}

export type { DearestPrices, MinigameWorld, PriceSlot };
