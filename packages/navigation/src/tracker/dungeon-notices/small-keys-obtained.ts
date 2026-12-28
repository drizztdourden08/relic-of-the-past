/* @layer bridge-wasm @kind logic */
import { BIG_KEY_OFFSET, DUNGEON_KEYS_OFFSET } from '@rotp/game-core';
import type { CheckId, DungeonRecord } from '@rotp/game-data';
import { checkIdOfLocation } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';
import { PALACE_STEP } from './dungeon-notices.constants';
import { holdsPalaceItem } from './holds-palace-item';
import { spentSmallKeys } from './spent-small-keys';
import type { DungeonSave } from './dungeon-notices.type';

const heldSmallKeys = ({ byteAt, live }: DungeonSave, palaceIndex: number): number =>
  (live?.palaceIndex === palaceIndex ? live.smallKeys : byteAt(DUNGEON_KEYS_OFFSET + palaceIndex / PALACE_STEP));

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
): number => {
  const { palaceIndex = 0 } = dungeon.gameId;
  const holdsBigKey = holdsPalaceItem(save, BIG_KEY_OFFSET, palaceIndex);
  const fromMemory = heldSmallKeys(save, palaceIndex) + spentSmallKeys(dungeon.id, save, holdsBigKey);
  return Math.max(fromMemory, foundSmallKeys(dungeon, placement, completed));
};

export { smallKeysObtained };
