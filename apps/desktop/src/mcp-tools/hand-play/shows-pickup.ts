/* @layer renderer-app @kind logic */
import { devMemory } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { EFFECT_SLOTS, EFFECT_TYPES_RAM, ITEM_POSE_RAM, ITEM_RECEIPT_EFFECT } from './hand-play.constants';

const showsPickup = (core: DevCore): boolean =>
  devMemory.read(core, 'ram', ITEM_POSE_RAM) !== 0
  || devMemory.readRange(core, 'ram', EFFECT_TYPES_RAM, EFFECT_SLOTS).includes(ITEM_RECEIPT_EFFECT);

export { showsPickup };
