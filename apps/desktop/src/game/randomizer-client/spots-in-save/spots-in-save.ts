/* @layer bridge-wasm @kind logic */
import type { DevCore } from '@rotp/game-core';
import type { LocationKey, Placement } from '@rotp/randomizer';
import { soldShelves } from './sold-shelves';
import { takenGifts } from './taken-gifts';

const spotsInSave = (core: DevCore, placement: Placement): LocationKey[] =>
  [...soldShelves(core), ...takenGifts(core, placement)];

export { spotsInSave };
