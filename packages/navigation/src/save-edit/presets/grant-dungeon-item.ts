/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import { DUNGEON_PARTS, PALACE_STEP } from './presets.constants';
import { raiseField } from './raise-field';
import type { Granter } from './preset.type';

/** Sets the big key, map or compass flag of every dungeon the item belongs to. Small keys are left alone. */
const grantDungeonItem: Granter = (scratch, itemId) => {
  for (const { gameId, items } of all('dungeon')) {
    if (gameId.palaceIndex === undefined) continue;
    for (const [slot, part] of DUNGEON_PARTS) {
      if (items[slot] === itemId) raiseField(scratch, `dungeon.${gameId.palaceIndex / PALACE_STEP}.${part}`, 1);
    }
  }
};

export { grantDungeonItem };
