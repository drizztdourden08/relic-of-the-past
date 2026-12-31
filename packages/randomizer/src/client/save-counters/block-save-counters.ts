/* @layer bridge-wasm @kind logic */
import {
  SRM_BEE_SHOP_SOLD, SRM_GROVE_WON, SRM_MINIGAME_ITEMS_GIVEN, SRM_POND_THROWS, SRM_RIDDLES, SRM_SHOP_SOLD, SRM_SHOP_SOLD_COUNT,
  SRM_WISH_POND_THROWS, blockOffsetOf,
} from '@rotp/game-core';
import { WISH_POND_WATERS } from '../wish-pond-rung-keys.constants';
import { FIRST_GROVE_GAME } from './save-counters.constants';
import { riddlesSolvedOf } from './riddles-solved-of';
import type { SaveCounters } from './save-counters.type';

const blockSaveCounters = (block: Uint8Array): SaveCounters => {
  const byteAt = (address: number): number => block[blockOffsetOf(address)] ?? 0;
  return {
    soldAt: (shelf) => byteAt(shelf < SRM_SHOP_SOLD_COUNT ? SRM_SHOP_SOLD + shelf : SRM_BEE_SHOP_SOLD + shelf - SRM_SHOP_SOLD_COUNT),
    minigameItemsAt: (game) => {
      const first = game < FIRST_GROVE_GAME ? SRM_MINIGAME_ITEMS_GIVEN + game * 2 : SRM_GROVE_WON + (game - FIRST_GROVE_GAME) * 2;
      return byteAt(first) + byteAt(first + 1) * 256;
    },
    riddlesSolved: () => riddlesSolvedOf(byteAt(SRM_RIDDLES)),
    throwsAt: (id) => {
      const water = WISH_POND_WATERS.find(({ instance }) => instance.id === id);
      return byteAt(water === undefined ? SRM_POND_THROWS : SRM_WISH_POND_THROWS + water.pond);
    },
  };
};

export { blockSaveCounters };
