/* @layer shared-game @kind logic */
import { familyOfDungeonItem } from './family-of-dungeon-item';
import type { ItemKey } from '../../item-ids';
import type { DungeonItemMode, DungeonItemSetting } from '../dungeon-item.type';

const modeOfDungeonItem = (setting: DungeonItemSetting, item: ItemKey): DungeonItemMode => {
  const family = familyOfDungeonItem(item);
  if (family === undefined || setting[family] === 'universal') return 'original_dungeon';
  return setting[family];
};

export { modeOfDungeonItem };
