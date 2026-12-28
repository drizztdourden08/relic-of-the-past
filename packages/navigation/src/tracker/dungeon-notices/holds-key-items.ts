/* @layer bridge-wasm @kind logic */
import { getDungeon } from '@rotp/game-data';
import type { DungeonId } from '@rotp/game-data';
import { PALACE_ITEMS } from './dungeon-notices.constants';
import { holdsPalaceItem } from './holds-palace-item';
import { smallKeysObtained } from './small-keys-obtained';
import type { DungeonNoticeSource } from './dungeon-notices.type';

const holdsKeyItems = (dungeonId: DungeonId, { save, placement, completed }: DungeonNoticeSource): boolean => {
  const dungeon = getDungeon(dungeonId);
  const { items, gameId: { palaceIndex } } = dungeon;
  if (save === null || palaceIndex === undefined) return false;
  const holdsAll = PALACE_ITEMS.every(([item, offset]) => items[item] === null || holdsPalaceItem(save, offset, palaceIndex));
  return holdsAll && smallKeysObtained(dungeon, save, placement, completed) >= items.smallKeyCount;
};

export { holdsKeyItems };
