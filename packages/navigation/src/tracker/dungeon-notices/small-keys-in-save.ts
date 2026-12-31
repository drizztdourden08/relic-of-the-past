/* @layer bridge-wasm @kind logic */
import { BIG_KEY_OFFSET } from '@rotp/game-core';
import type { DungeonRecord } from '@rotp/game-data';
import { heldSmallKeys } from './held-small-keys';
import { holdsPalaceItem } from './holds-palace-item';
import { spentSmallKeys } from './spent-small-keys';
import type { DungeonSave } from './dungeon-notices.type';

const smallKeysInSave = ({ id, gameId: { palaceIndex = 0 } }: DungeonRecord, save: DungeonSave): number =>
  heldSmallKeys(save, palaceIndex) + spentSmallKeys(id, save, holdsPalaceItem(save, BIG_KEY_OFFSET, palaceIndex));

export { smallKeysInSave };
