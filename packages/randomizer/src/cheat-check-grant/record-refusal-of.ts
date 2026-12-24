/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { REFUSAL_OF_KIND } from './cheat-check-grant.constants';
import type { OriginalRefusal } from './cheat-check-grant.type';

const recordRefusalOf = (check: CheckRecord): OriginalRefusal | null => {
  const { kind, statusOnly, derived, derivedDungeon, shop, pond, gameId } = check;
  if (statusOnly === true || derived !== undefined || derivedDungeon !== undefined) return 'event';
  if (shop !== undefined || pond !== undefined || gameId.shopSeam !== undefined) return 'shop-or-pond';
  if (gameId.compare !== undefined) return 'counter';
  return REFUSAL_OF_KIND[kind] ?? null;
};

export { recordRefusalOf };
