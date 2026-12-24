/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import { dungeonPartFieldId } from '../writers';
import { DUNGEON_PARTS } from '../writers/writers.constants';
import { raiseField } from './raise-field';
import type { Granter } from './preset.type';

const grantDungeonItem: Granter = (scratch, itemId) => {
  for (const dungeon of all('dungeon')) {
    for (const [slot, part] of DUNGEON_PARTS) {
      const fieldId = dungeon.items[slot] === itemId ? dungeonPartFieldId(dungeon, part) : null;
      if (fieldId !== null) raiseField(scratch, fieldId, 1);
    }
  }
};

export { grantDungeonItem };
