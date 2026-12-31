/* @layer bridge-wasm @kind logic */
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { checkIdOfLocation } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { smallKeysInSave } from './small-keys-in-save';
import type { DungeonSave } from './dungeon-notices.type';

const foundSmallKeys = (dungeon: DungeonRecord, placement: Placement | null, completed: ReadonlySet<CheckId>): number => {
  if (placement === null) return 0;
  const { smallKey } = dungeon.items;
  return Object.entries(placement.locations).filter(([location, item]) => {
    if (item !== smallKey) return false;
    const checkId = checkIdOfLocation(location);
    return checkId !== undefined && completed.has(checkId);
  }).length;
};

const smallKeysObtained = (
  dungeon: DungeonRecord, save: DungeonSave, placement: Placement | null, completed: ReadonlySet<CheckId>,
): number => Math.max(smallKeysInSave(dungeon, save), foundSmallKeys(dungeon, placement, completed));

export { smallKeysObtained };
