/* @layer shared-game @kind logic */
import type { RegionId } from '@rotp/game-data';
import { BEE_SHOP_PASSAGES } from './bee-shop-passages.constants';
import type { RegionGraphRow } from '../region.type';
import type { SeedGba } from './gba.type';

const gbaPassagesOf = (gba: SeedGba | undefined, source: RegionId): readonly RegionGraphRow[] =>
  (gba?.beeShop === true ? BEE_SHOP_PASSAGES.filter(({ from }) => from === source) : []);

export { gbaPassagesOf };
