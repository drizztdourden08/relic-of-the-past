/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { DungeonRecord } from '@rotp/game-data';
import type { ItemKey } from '@rotp/randomizer';
import { SMALL_KEY_DOORS } from './small-key-doors.constants';
import { smallKeysInSave } from './small-keys-in-save';
import type { DungeonSave } from './dungeon-notices.type';

const missingSmallKeys = (save: DungeonSave, opened: readonly ItemKey[]): DungeonRecord[] => all('dungeon').filter((dungeon) => {
  const { smallKey } = dungeon.items;
  return SMALL_KEY_DOORS[dungeon.id] !== undefined && opened.filter((item) => item === smallKey).length > smallKeysInSave(dungeon, save);
});

export { missingSmallKeys };
