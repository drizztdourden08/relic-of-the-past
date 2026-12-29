/* @layer shared-game @kind types */
import type { ShopBottleContent, ShopPrice } from '../shops/shop-price.type';

type MinigameId = 'chest' | 'kakariko' | 'lost-woods' | 'digging' | 'archery' | 'grove-ball' | 'grove-pots';

type WinWay = 'original' | 'chance' | 'sure' | 'limit';

type NumberRange = readonly [from: number, to: number];

interface WinSetting {
  way: WinWay;
  items: number;
  percent: number;
  places: NumberRange;
  latest: number;
}

type PriceWay = 'original' | 'by-seed' | 'every-try' | 'rising';

type PriceKind = 'rupees' | 'bombs' | 'arrows' | 'hearts' | 'bottle' | 'item';

interface PriceSetting {
  way: PriceWay;
  kinds: readonly PriceKind[];
  rupees: NumberRange;
  bombs: NumberRange;
  arrows: NumberRange;
  hearts: NumberRange;
  bottles: readonly ShopBottleContent[];
  rounds: number;
}

/** Results of a game in the order they come. The last `tail` of them repeat for ever. */
interface ResultList {
  results: readonly number[];
  tail: number;
}

interface PriceList {
  prices: readonly ShopPrice[];
  tail: number;
}

export type { MinigameId, NumberRange, PriceKind, PriceList, PriceSetting, PriceWay, ResultList, WinSetting, WinWay };
