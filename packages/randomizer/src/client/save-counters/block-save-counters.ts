/* @layer bridge-wasm @kind logic */
import { SRM_POND_THROWS, SRM_SHOP_SOLD, SRM_WISH_POND_THROWS, blockOffsetOf } from '@rotp/game-core';
import { WISH_POND_WATERS } from '../wish-pond-rung-keys.constants';
import type { SaveCounters } from './save-counters.type';

const blockSaveCounters = (block: Uint8Array): SaveCounters => {
  const byteAt = (address: number): number => block[blockOffsetOf(address)] ?? 0;
  return {
    soldAt: (shelf) => byteAt(SRM_SHOP_SOLD + shelf),
    throwsAt: (id) => {
      const water = WISH_POND_WATERS.find(({ instance }) => instance.id === id);
      return byteAt(water === undefined ? SRM_POND_THROWS : SRM_WISH_POND_THROWS + water.pond);
    },
  };
};

export { blockSaveCounters };
