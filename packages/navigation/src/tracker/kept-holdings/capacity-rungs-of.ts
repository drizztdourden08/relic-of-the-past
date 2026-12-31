/* @layer bridge-wasm @kind logic */
import { ARROW_UPGRADES_OFFSET, BOMB_UPGRADES_OFFSET, MAGIC_USE_OFFSET, SRM_EMPTY_RUNG, SRM_WALLET_LADDER_INDEX, blockOffsetOf } from '@rotp/game-core';
import type { KeptHoldings } from '@rotp/randomizer';
import { EMPTY_RUNG_PLACE } from './kept-holdings.constants';

const capacityRungsOf = (byteAt: (offset: number) => number): KeptHoldings['capacityRungs'] => {
  const steppedRung = (levelOffset: number, place: number): number => {
    const level = byteAt(levelOffset);
    return level === 0 && byteAt(blockOffsetOf(SRM_EMPTY_RUNG) + place) !== 0 ? 0 : level + 1;
  };
  return {
    explosives: steppedRung(BOMB_UPGRADES_OFFSET, EMPTY_RUNG_PLACE.explosives),
    projectiles: steppedRung(ARROW_UPGRADES_OFFSET, EMPTY_RUNG_PLACE.projectiles),
    meter: steppedRung(MAGIC_USE_OFFSET, EMPTY_RUNG_PLACE.meter),
    wallet: byteAt(blockOffsetOf(SRM_WALLET_LADDER_INDEX)),
  };
};

export { capacityRungsOf };
